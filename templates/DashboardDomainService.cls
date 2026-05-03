/**
 * APEX SERVICE TEMPLATE
 * Copy and rename per domain: PipelineService, ActivityService, AccountService, etc.
 * 
 * Rules:
 * - with sharing always — enforces record-level security
 * - cacheable: true on read methods — improves LWC performance
 * - Return wrapper/DTO objects — never raw SObjects
 * - One class per dashboard domain
 */
public with sharing class DashboardDomainService {

    // ─── DTO / Wrapper ─────────────────────────────────────────────────

    public class KpiResult {
        @AuraEnabled public Decimal currentValue;
        @AuraEnabled public Decimal targetValue;
        @AuraEnabled public Decimal priorPeriodValue;
        @AuraEnabled public String  trend;      // 'up', 'down', 'flat'
        @AuraEnabled public String  status;     // 'good', 'warning', 'danger'
        @AuraEnabled public String  label;
        @AuraEnabled public String  formattedValue;
    }

    public class ChartDataPoint {
        @AuraEnabled public String  label;
        @AuraEnabled public Decimal value;
        @AuraEnabled public String  category;
        @AuraEnabled public String  colour;
    }

    public class ChartResult {
        @AuraEnabled public List<ChartDataPoint> dataPoints;
        @AuraEnabled public String               chartType;
        @AuraEnabled public Decimal              total;
    }

    public class DashboardResult {
        @AuraEnabled public KpiResult             pipelineKpi;
        @AuraEnabled public KpiResult             winRateKpi;
        @AuraEnabled public ChartResult           stageChart;
        @AuraEnabled public List<OpportunityRow>  atRiskDeals;
        @AuraEnabled public String                errorMessage;
    }

    public class OpportunityRow {
        @AuraEnabled public String  id;
        @AuraEnabled public String  name;
        @AuraEnabled public String  accountName;
        @AuraEnabled public String  stage;
        @AuraEnabled public Decimal amount;
        @AuraEnabled public Date    closeDate;
        @AuraEnabled public String  owner;
        @AuraEnabled public String  riskReason;
    }

    // ─── Main Entry Points ─────────────────────────────────────────────

    @AuraEnabled(cacheable=true)
    public static DashboardResult getDashboardData(
        String  dateRangeFilter,
        String  ownerIdFilter,
        String  regionFilter
    ) {
        DashboardResult result = new DashboardResult();
        try {
            result.pipelineKpi  = getPipelineKpi(dateRangeFilter, ownerIdFilter);
            result.winRateKpi   = getWinRateKpi(dateRangeFilter, ownerIdFilter);
            result.stageChart   = getStageDistribution(dateRangeFilter, ownerIdFilter);
            result.atRiskDeals  = getAtRiskDeals(ownerIdFilter);
        } catch(Exception e) {
            result.errorMessage = e.getMessage();
        }
        return result;
    }

    // ─── Private Helpers ───────────────────────────────────────────────

    private static KpiResult getPipelineKpi(String dateRange, String ownerId) {
        KpiResult kpi = new KpiResult();

        // Build dynamic filter — extend as needed
        String whereClause = 'StageName NOT IN (\'Closed Won\', \'Closed Lost\')';
        if (String.isNotBlank(ownerId)) {
            whereClause += ' AND OwnerId = :ownerId';
        }

        List<AggregateResult> results = Database.query(
            'SELECT SUM(Amount) total FROM Opportunity WHERE ' + whereClause
            + ' WITH USER_MODE'  // enforces FLS + sharing
        );

        Decimal total = (Decimal) results[0].get('total');
        kpi.currentValue    = total != null ? total : 0;
        kpi.label           = 'Open Pipeline';
        kpi.formattedValue  = formatCurrency(kpi.currentValue);
        kpi.status          = kpi.currentValue >= 1000000 ? 'good' : 'warning';
        return kpi;
    }

    private static KpiResult getWinRateKpi(String dateRange, String ownerId) {
        KpiResult kpi = new KpiResult();
        // Query closed won vs total closed — calculate win rate
        // ... implement per org schema
        kpi.label = 'Win Rate';
        return kpi;
    }

    private static ChartResult getStageDistribution(String dateRange, String ownerId) {
        ChartResult chart = new ChartResult();
        chart.dataPoints = new List<ChartDataPoint>();
        chart.chartType  = 'funnel';

        List<AggregateResult> results = [
            SELECT StageName stage, COUNT(Id) cnt, SUM(Amount) total
            FROM   Opportunity
            WHERE  StageName NOT IN ('Closed Won','Closed Lost')
            WITH   USER_MODE
            GROUP  BY StageName
            ORDER  BY COUNT(Id) DESC
        ];

        for (AggregateResult ar : results) {
            ChartDataPoint dp = new ChartDataPoint();
            dp.label    = (String)  ar.get('stage');
            dp.value    = (Decimal) ar.get('total');
            dp.category = (String)  ar.get('stage');
            chart.dataPoints.add(dp);
        }
        return chart;
    }

    private static List<OpportunityRow> getAtRiskDeals(String ownerId) {
        List<OpportunityRow> rows = new List<OpportunityRow>();

        // Flag deals with no activity in 30+ days or past close date
        for (Opportunity opp : [
            SELECT Id, Name, Account.Name, StageName, Amount, CloseDate,
                   Owner.Name, LastActivityDate
            FROM   Opportunity
            WHERE  StageName NOT IN ('Closed Won','Closed Lost')
            AND    (CloseDate < TODAY OR LastActivityDate < LAST_N_DAYS:30)
            WITH   USER_MODE
            ORDER  BY Amount DESC NULLS LAST
            LIMIT  10
        ]) {
            OpportunityRow row = new OpportunityRow();
            row.id          = opp.Id;
            row.name        = opp.Name;
            row.accountName = opp.Account?.Name;
            row.stage       = opp.StageName;
            row.amount      = opp.Amount;
            row.closeDate   = opp.CloseDate;
            row.owner       = opp.Owner.Name;
            row.riskReason  = opp.CloseDate < Date.today()
                              ? 'Past close date'
                              : 'No activity 30+ days';
            rows.add(row);
        }
        return rows;
    }

    // ─── Utility ───────────────────────────────────────────────────────

    private static String formatCurrency(Decimal value) {
        if (value == null) return '$0';
        if (value >= 1000000) return '$' + (value / 1000000).setScale(1) + 'M';
        if (value >= 1000)    return '$' + (value / 1000).setScale(0)    + 'k';
        return '$' + value.setScale(0);
    }
}
