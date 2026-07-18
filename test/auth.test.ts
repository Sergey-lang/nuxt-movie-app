import { describe, expect, it } from 'vitest';
import { toPublicProfile } from '../server/utils/auth';

describe('auth response sanitization', () => {
    it('does not expose password or external metadata', () => {
        const profile = toPublicProfile({
            id: 1,
            email: 'john@example.com',
            name: 'John',
            role: 'customer',
            avatar: 'https://example.com/avatar.jpg',
            password: 'secret',
            creationAt: '2026-01-01',
        });

        expect(profile).toEqual({
            id: 1,
            email: 'john@example.com',
            name: 'John',
            role: 'customer',
            avatar: 'https://example.com/avatar.jpg',
        });
        expect(profile).not.toHaveProperty('password');
    });
});
