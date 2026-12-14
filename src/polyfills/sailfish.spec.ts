import { polyfillObjectHasOwn } from './sailfish';

describe('Sailfish polyfills', () => {
  const original = Object.getOwnPropertyDescriptor(Object, 'hasOwn');

  afterEach(() => {
    if (original) {
      Object.defineProperty(Object, 'hasOwn', original);
    }
  });

  it('adds Object.hasOwn when the engine lacks it (Gecko ESR91)', () => {
    Reflect.deleteProperty(Object, 'hasOwn');
    expect((Object as Partial<ObjectConstructor>).hasOwn).toBeUndefined();

    polyfillObjectHasOwn();

    const proto = { inherited: 1 };
    const obj: object = Object.assign(Object.create(proto) as object, {
      own: 1,
    });
    expect(Object.hasOwn(obj, 'own')).toBe(true);
    expect(Object.hasOwn(obj, 'inherited')).toBe(false);
  });

  it('keeps the native Object.hasOwn when present', () => {
    const native = Object.hasOwn;
    polyfillObjectHasOwn();
    expect(Object.hasOwn).toBe(native);
  });
});
