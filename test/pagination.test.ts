import { describe, expect, it } from 'vitest';
import {
    getPaginationItems,
    isPaginationItemDisabled,
} from '../app/shared/utils/pagination';

describe('pagination', () => {
    it('returns every page for a short result set', () => {
        expect(getPaginationItems(1, 3)).toEqual(['prev', 1, 2, 3, 'next']);
    });

    it('uses unique ellipsis items around the current page', () => {
        expect(getPaginationItems(5, 10)).toEqual([
            'prev',
            1,
            'dots-left',
            4,
            5,
            6,
            'dots-right',
            10,
            'next',
        ]);
    });

    it('keeps the beginning and end ranges stable', () => {
        expect(getPaginationItems(1, 10)).toEqual([
            'prev',
            1,
            2,
            3,
            4,
            'dots-right',
            10,
            'next',
        ]);
        expect(getPaginationItems(10, 10)).toEqual([
            'prev',
            1,
            'dots-left',
            7,
            8,
            9,
            10,
            'next',
        ]);
    });

    it('disables arrows only at their boundaries', () => {
        expect(isPaginationItemDisabled('prev', 1, 3)).toBe(true);
        expect(isPaginationItemDisabled('next', 1, 3)).toBe(false);
        expect(isPaginationItemDisabled('next', 3, 3)).toBe(true);
        expect(isPaginationItemDisabled('dots-left', 2, 10)).toBe(true);
    });
});
