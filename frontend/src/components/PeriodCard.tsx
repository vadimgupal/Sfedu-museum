import type { Period } from '../types/Period'

type Props = {
    period: Period
}

function PeriodCard({ period }: Props) {
    return (
        <div className="period-card">
            <h3>
                {period.startYear} — {period.endYear}
            </h3>
        </div>
    )
}

export default PeriodCard