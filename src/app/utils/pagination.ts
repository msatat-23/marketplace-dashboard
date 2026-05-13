export const createPaginationRange = (
    currentPage: number,
    totalPages: number
): number[] => {
    if (totalPages <= 1) return [1];

    const pages = new Set<number>();

    pages.add(1);
    pages.add(totalPages);

    for (let i = currentPage - 1; i <= currentPage + 1; i += 1) {
        if (i > 1 && i < totalPages) {
            pages.add(i);
        }
    }

    return Array.from(pages).sort((a, b) => a - b);
};