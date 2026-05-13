type DashboardCustomTooltipProps = {
    active?: boolean;
    payload?: Array<{ value: number; name: string; color: string }>;
    label?: string;
};

export default function DashboardCustomTooltip({
    active,
    payload,
    label,
}: DashboardCustomTooltipProps) {
    if (!active || !payload || !payload.length) return null;

    return (
        <div
            style={{
                background: "#ffffff",
                border: "1px solid #dbe5ef",
                borderRadius: "14px",
                padding: "10px 12px",
                boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
            }}
        >
            <p
                style={{
                    margin: 0,
                    marginBottom: "8px",
                    color: "#0f172a",
                    fontWeight: 700,
                    fontSize: "14px",
                }}
            >
                {label}
            </p>

            {payload.map((entry) => (
                <div
                    key={entry.name}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#334155",
                        fontSize: "13px",
                        marginTop: "4px",
                    }}
                >
                    <span
                        style={{
                            width: "10px",
                            height: "10px",
                            borderRadius: "50%",
                            background: entry.color,
                            display: "inline-block",
                        }}
                    />
                    <span>{entry.name}</span>
                    <strong>{entry.value}</strong>
                </div>
            ))}
        </div>
    );
}