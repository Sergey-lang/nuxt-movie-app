export type PageItem = number | 'prev' | 'next' | 'dots-left' | 'dots-right';

export const getPaginationItems = (currentPage: number, totalPages: number): PageItem[] => {
    const total = Math.max(0, totalPages);
    const current = Math.min(Math.max(1, currentPage), Math.max(1, total));
    const pages: PageItem[] = ['prev'];

    if (total <= 5) {
        for (let page = 1; page <= total; page += 1) pages.push(page);
    } else {
        pages.push(1);
        let start = Math.max(2, current - 1);
        let end = Math.min(total - 1, current + 1);

        if (current <= 3) end = 4;
        if (current >= total - 2) start = total - 3;
        if (start > 2) pages.push('dots-left');
        for (let page = start; page <= end; page += 1) pages.push(page);
        if (end < total - 1) pages.push('dots-right');
        pages.push(total);
    }

    pages.push('next');
    return pages;
};

export const isPaginationItemDisabled = (
    item: PageItem,
    currentPage: number,
    totalPages: number,
): boolean =>
    (typeof item === 'string' && item.startsWith('dots')) ||
    (item === 'prev' && currentPage <= 1) ||
    (item === 'next' && currentPage >= totalPages);
