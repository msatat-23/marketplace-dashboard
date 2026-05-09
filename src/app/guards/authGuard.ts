

export function isAuthenticated() {
    return !!localStorage.getItem("token");
};

export function notAuthenticated() {
    return !localStorage.getItem("token");
};