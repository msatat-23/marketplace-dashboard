import classes from "./notes.module.css";
import DashboardSectionCard from "./section-card";

const DashboardNotes = () => {


    return (
        <DashboardSectionCard
            title="ملاحظات سريعة"
            subtitle="قسم بسيط لعرض تنبيهات أو ملاحظات إدارية"   >

            <div className={classes.notesBox}>

                <div className={classes.noteItem}>
                    <h4 className={classes.noteTitle}>رفع جودة المراجعة</h4>
                    <p className={classes.noteText}>
                        يفضل مراجعة طلبات المتاجر مرتين يوميًا لتقليل وقت الانتظار.
                    </p>
                </div>

                <div className={classes.noteItem}>
                    <h4 className={classes.noteTitle}>متابعة الإعلانات المعلقة</h4>
                    <p className={classes.noteText}>
                        هناك عدد من الإعلانات المعلقة منذ أكثر من 24 ساعة.
                    </p>
                </div>

                <div className={classes.noteItem}>
                    <h4 className={classes.noteTitle}>تحسين التصنيفات</h4>
                    <p className={classes.noteText}>
                        قد يكون من المفيد ترتيب التصنيفات الأكثر استخدامًا في الواجهة.
                    </p>
                </div>

            </div>

        </DashboardSectionCard>
    );
};
export default DashboardNotes;