import {getStringInfo, toUpperCase} from '../app/Utils';

describe('Utils test suite', () => {

    it('should return uppercase of a valid string', () => {

        //arrage:
        const sut = toUpperCase;
        const expected = 'ABC';
        //act:
        const actual = sut('abc')

        //assert:
        expect(actual).toBe(expected);
    })

    describe('ToUpperCase example', () => {
        it.only.each([
            {input: 'abc', expected: 'ABC'},
            {input: 'My-String', expected: 'MY-STRING'},
            {input: 'def', expected: 'DEF'}
        ]) ('$input toUpperCase should be $expected', ({input, expected}) => {
            const actual = toUpperCase(input);
            expect(actual).toBe(expected)
        });
    })

    describe('getStringInfo for arg My-String should', () => {
        test('return right length',  () => {
            const actual = getStringInfo('My-String');

            expect(actual.characters).toHaveLength(9)
        });

        test('return right lower case', () => {
            const actual = getStringInfo('My-String');

            expect(actual.lowerCase).toBe('my-string');
        });

        test('retrun right upper case', () => {
            const actual = getStringInfo('My-String');

            expect(actual.upperCase).toBe('MY-STRING');
        });

        
        test('retrun right characters', () => {
            const actual = getStringInfo('My-String');

            expect(actual.characters).toEqual(['M', 'y', '-', 'S', 't', 'r', 'i', 'n', 'g']);
            expect(actual.characters).toContain<string>('M');
            expect(actual.characters).toEqual(
                expect.arrayContaining(['t', 'r', 'i', 'n', 'g','M', 'y', '-', 'S'])
            )

        });

        test('retrun defined extra info', () => {
            const actual = getStringInfo('My-String');
            expect(actual.extraInfo).toBeDefined()
        });

        test('retrun defined extra info', () => {
            const actual = getStringInfo('My-String');
            expect(actual.extraInfo).toEqual({})
        });
    })
});