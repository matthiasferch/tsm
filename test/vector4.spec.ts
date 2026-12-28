import { expect } from 'chai'
import { Epsilon, Vector4 } from '../src/tsm'

describe('Vector4', () => {
  it('resets', () => {
    const vector = new Vector4([1.0, 2.0, 3.0, 4.0])

    vector.reset()

    expect(vector.x).to.equal(0)
    expect(vector.y).to.equal(0)
    expect(vector.z).to.equal(0)
    expect(vector.w).to.equal(1)
  })

  it('copies', () => {
    const vector1 = new Vector4([1.0, 2.0, 3.0, 4.0])
    const vector2 = vector1.clone()

    expect(vector2.x).to.equal(vector1.x)
    expect(vector2.y).to.equal(vector1.y)
    expect(vector2.z).to.equal(vector1.z)
    expect(vector2.w).to.equal(vector1.w)
  })

  it('negates', () => {
    const vector = new Vector4([1.0, 2.0, 3.0, 4.0])

    vector.negate()

    expect(vector.x).to.equal(-1.0)
    expect(vector.y).to.equal(-2.0)
    expect(vector.z).to.equal(-3.0)
    expect(vector.w).to.equal(-4.0)
  })

  it('compares', () => {
    const vector1 = new Vector4([1.0, 2.0, 3.0, 4.0])
    const vector2 = new Vector4([1.0, 2.0, 3.0, 4.0])
    const vector3 = new Vector4([2.0, 3.0, 4.0, 5.0])

    expect(vector1.equals(vector2)).to.equal(true)
    expect(vector1.equals(vector3)).to.equal(false)
  })

  it('adds', () => {
    const vector1 = new Vector4([1.0, 2.0, 3.0, 4.0])
    const vector2 = new Vector4([2.0, 3.0, 4.0, 5.0])

    const result = vector1.add(vector2)

    expect(result.x).to.be.approximately(3.0, Epsilon)
    expect(result.y).to.be.approximately(5.0, Epsilon)
    expect(result.z).to.be.approximately(7.0, Epsilon)
    expect(result.w).to.be.approximately(9.0, Epsilon)
  })

  it('subtracts', () => {
    const vector1 = new Vector4([1.0, 2.0, 3.0, 4.0])
    const vector2 = new Vector4([2.0, 4.0, 6.0, 8.0])

    const result = vector1.subtract(vector2)

    expect(result.x).to.be.approximately(-1.0, Epsilon)
    expect(result.y).to.be.approximately(-2.0, Epsilon)
    expect(result.z).to.be.approximately(-3.0, Epsilon)
    expect(result.w).to.be.approximately(-4.0, Epsilon)
  })

  it('multiplies', () => {
    const vector1 = new Vector4([2.0, 3.0, 4.0, 5.0])
    const vector2 = new Vector4([5.0, 6.0, 7.0, 8.0])

    const result = vector1.multiply(vector2)

    expect(result.x).to.be.approximately(10.0, Epsilon)
    expect(result.y).to.be.approximately(18.0, Epsilon)
    expect(result.z).to.be.approximately(28.0, Epsilon)
    expect(result.w).to.be.approximately(40.0, Epsilon)
  })

  it('divides', () => {
    const vector1 = new Vector4([2.0, 3.0, 0.8, 3.0])
    const vector2 = new Vector4([5.0, 6.0, 4.0, 2.0])

    const result = vector1.divide(vector2)

    expect(result.x).to.be.approximately(0.4, Epsilon)
    expect(result.y).to.be.approximately(0.5, Epsilon)
    expect(result.z).to.be.approximately(0.2, Epsilon)
    expect(result.w).to.be.approximately(1.5, Epsilon)
  })

  it('scales', () => {
    const vector = new Vector4([1.0, 2.0, 3.0, 4.0])

    vector.scale(2.0)

    expect(vector.x).to.be.approximately(2.0, Epsilon)
    expect(vector.y).to.be.approximately(4.0, Epsilon)
    expect(vector.z).to.be.approximately(6.0, Epsilon)
    expect(vector.w).to.be.approximately(8.0, Epsilon)
  })

  it('normalizes', () => {
    const vector = new Vector4([1.0, 2.0, 3.0, 4.0])

    vector.normalize()

    expect(vector.x).to.be.approximately(0.18257, Epsilon)
    expect(vector.y).to.be.approximately(0.36515, Epsilon)
    expect(vector.z).to.be.approximately(0.54772, Epsilon)
    expect(vector.w).to.be.approximately(0.73029, Epsilon)
  })
})
