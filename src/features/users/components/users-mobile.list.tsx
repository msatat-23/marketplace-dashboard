import classes from "./users-mobile.list.module.css";
import type { UserListItem } from "../types/users.types";
import UserCard from "./user-card";

type UsersMobileListProps = {
    users: UserListItem[];
};

export default function UsersMobileList({
    users,
}: UsersMobileListProps) {
    return (
        <section className={classes.list}>
            {users.map((user) => (
                <UserCard key={user.id} user={user} />
            ))}
        </section>
    );
}