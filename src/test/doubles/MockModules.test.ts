jest.mock('../../app/doubles/OtherUtils', () => ({
    ...jest.requireActual('../../app/doubles/OtherUtils'),
    calculateComplexity: () => 10
}));

jest.mock('uuid', () => ({
    v4: () => '123'
}))

import * as OtherUtils from '../../app/doubles/OtherUtils'

describe('module tests', () => {

    it('calculate complexity', () => {
        const actual = OtherUtils.calculateComplexity({} as any);
        expect(actual).toBe(10);
    });

    it('Kepp other function', () => {
        const result = OtherUtils.toUpperCase('abc');
        expect(result).toBe('ABC');
    });

    it('string with id', () => {
        const actual = OtherUtils.toLowerCaseWithId('ABC');
        expect(actual).toBe('abc123');
    })
})