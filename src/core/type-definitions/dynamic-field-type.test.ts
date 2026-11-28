import { describe, expect, it } from 'vitest';
import { DynamicFieldType } from '../../index';

describe('public dynamic field type export', () => {
  it('exports DynamicFieldType from the package entry point', () => {
    expect(DynamicFieldType.TEXT).toBe('text');
  });
});
