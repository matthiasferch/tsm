import { expect } from 'chai'
import { Matrix2 } from '../src/tsm'

describe('Matrix2', () => {
  it('transposes', () => {
    const matrix = new Matrix2([
      1.0, 2.0,
      3.0, 4.0,
    ])

    matrix.transpose()

    expect(matrix[0]).to.equal(1.0)
    expect(matrix[1]).to.equal(3.0)
    expect(matrix[2]).to.equal(2.0)
    expect(matrix[3]).to.equal(4.0)
  })

  it('transposes into a separate destination without modifying the source', () => {
    const matrix = new Matrix2([1, 2, 3, 4])
    const destination = new Matrix2([5, 6, 7, 8])

    expect(matrix.transpose(destination)).to.equal(destination)
    expect([...destination]).to.deep.equal([1, 3, 2, 4])
    expect([...matrix]).to.deep.equal([1, 2, 3, 4])
  })

  it('inverts', () => {
    const matrix = new Matrix2([
      1.0, 2.0,
      3.0, 4.0,
    ])

    matrix.invert()

    expect(matrix[0]).to.equal(-2.0)
    expect(matrix[1]).to.equal(1.0)
    expect(matrix[2]).to.equal(1.5)
    expect(matrix[3]).to.equal(-0.5)
  })
})
