# tsm

tsm is a standalone TypeScript library for vectors, matrices and quaternions.
It uses the math classes from [luz](https://github.com/matthiasferch/luz/tree/4f675303f1ae6e3af612830ccaa2d20be98d81e1/packages/math)
and has no runtime dependencies.

This update replaces the old default export and lowercase names with named exports.
The package exports `Vector2`, `Vector3`, `Vector4`, `Matrix2`, `Matrix3`, `Matrix4`,
`Quaternion` and the comparison tolerance `Epsilon`.

## Rotate and translate a point

```ts
import { Matrix4, Quaternion, Vector3 } from 'tsm'

const rotation = Quaternion.setFromAxisAngle(Vector3.createUp(), Math.PI / 2)
const translation = new Vector3([2, 3, 4])
const transform = Matrix4.createTransform(translation, rotation)
const point = transform.transformVector3(new Vector3([0, 0, 1]))

console.log(point.xyz) // [3, 3, 4]
```

Angles for axis-angle rotations are in radians. `Matrix4.createPerspective`
takes a vertical field of view in degrees.

Use `transform.decompose(translation, rotation, scale)` to recover a `Vector3`,
a `Matrix3` and an optional `Vector3` from a transform without shear.
Reflections appear as a negative X scale. Zero scale hides the orientation
of an axis, so the method completes a right-handed rotation from the
remaining axes. If all scales are zero, it returns the identity rotation.

## Storage and copying

All seven classes extend `Float32Array`. Their constructors accept an array-like
value with exactly the required number of components. Use `length` for the
component count and `magnitude` for the length of a vector or quaternion.

```ts
import { Vector3 } from 'tsm'

const a = new Vector3([1, 2, 3])
const b = new Vector3([4, 5, 6])
const sum = Vector3.add(a, b) // allocates a new vector
const result = new Vector3()
Vector3.add(a, b, result) // reuses result
a.add(b) // updates a in place

const copy = sum.clone()
copy.copyFrom(b)
a.copyTo(result)
```

`calculateSum`, `calculateDifference`, `calculateProduct` and `calculateDivision`
combine vectors component by component, from left to right. Passing one vector
returns a copy. With no arguments, sum and difference return all zeros, while
product and division return all ones.

Swizzles such as `xyz` return plain arrays. Assigning to a swizzle updates the
underlying components. Use `serialize()` and `await Vector3.deserialize(values)`
to round-trip a vector through a plain array.

## Matrices

Matrices store components in column-major order. Row and column indices start
at zero.

```ts
import { Matrix2 } from 'tsm'

const matrix = new Matrix2([1, 2, 3, 4])
console.log([...matrix.getRow(0)]) // [1, 3]
console.log([...matrix.getColumn(0)]) // [1, 2]

const inverse = new Matrix2()
if (matrix.tryInvert(inverse)) {
  console.log([...inverse]) // [-2, 1, 1.5, -0.5]
}
```

For matrices and quaternions, `tryInvert` returns `false` and leaves the
destination unchanged if inversion fails. `invert` throws a `RangeError` on
failure. Both operate in place when the destination is omitted.

## Development

Run `npm install` to install development tools and build the library. Run
`npm test` for the math tests and `npm run lint` for linting.

`npm run build` emits JavaScript and TypeScript declarations in `dist/lib/`
and rebuilds `dist/tsm.js`. Load the latter with a classic script tag to use
the browser global, for example `tsm.Vector3.createUp()`.

## Releases

Push a new version tag such as `v0.8.1` or `0.8.1` to run the tests, build the
library and attach `tsm-0.8.1.tgz` to a GitHub Release. The workflow sets the
package version from the tag in the build checkout only. Tags such as
`v0.9.0-rc.1` produce GitHub prereleases.
