import CancelBtn from "../btns/cancelBtn";
import RefreshBtn from "../btns/refresh-btn";
import classes from "./details-page-header.module.css";
import HeaderBadge from "./header-badge";



type DetailsPageHeaderBadge = {
    label: string;
    value: string | number;
};

type DetailsPageHeaderProps = {
    title: string;
    subtitle: string;
    badges?: DetailsPageHeaderBadge[];
    onBack: () => void;
    onRefresh: () => void;
    primaryActionTitle?: string;
    onPrimaryAction?: () => void;
};


const DetailsPageHeader = (
    {
        title,
        subtitle,
        badges = [],
        onBack,
        onRefresh,
        primaryActionTitle,
        onPrimaryAction,
    }: DetailsPageHeaderProps) => {




    return (
        <section className={classes.header}>

            <div className={classes.content}>

                <div className={classes.topRow}>

                    <CancelBtn
                        onClose={onBack}
                        loading={false}
                        title="رجوع" />

                    <div className={classes.textContent}>
                        <h1 className={classes.title}>
                            {title}
                        </h1>
                        <p className={classes.subtitle}>
                            {subtitle}
                        </p>
                    </div>

                </div>

            </div>

            <div className={classes.actions}>

                {
                    badges.length > 0 ? (
                        <div className={classes.badges}>
                            {
                                badges.map((badge) => (
                                    <HeaderBadge
                                        key={badge.value}
                                        property={badge.label}
                                        value={badge.value} />
                                ))
                            }
                        </div>
                    ) : null
                }

                <div className={classes.buttons}>

                    <RefreshBtn onRefresh={onRefresh} />

                    {
                        primaryActionTitle
                            ? <button
                                type="button"
                                className={classes.primaryButton}
                                onClick={onPrimaryAction} >
                                {primaryActionTitle}
                            </button>
                            : null
                    }

                </div>

            </div>

        </section>
    );
};

export default DetailsPageHeader;
