import { expect } from 'chai'
import 'mocha'

import mat3 from '../src/mat3'
import vec3 from '../src/vec3'
import { epsilon } from '../src/constants'

describe('mat3', () => {

  it('rotates all three columns around the z axis', () => {
    const matrix = new mat3([
        1, 2, 3,
        4, 5, 6,
        7, 8, 9,
    ])

    matrix.rotate(Math.PI / 2, new vec3([0, 0, 1]))

    const expected = [4, 5, 6, -1, -2, -3, 7, 8, 9]
    expected.forEach((value, i) => {
        expect(matrix.at(i)).to.be.closeTo(value, epsilon)
    })
  })

  it('transposes', () => {
    const matrix = new mat3([
        1.0, 2.0, 3.0,
        4.0, 5.0, 6.0,
        7.0, 8.0, 9.0,
        10.0, 11.0, 12.0,
    ])

    matrix.transpose()

    expect(matrix.at(0)).to.equal(1.0)
    expect(matrix.at(1)).to.equal(4.0)
    expect(matrix.at(2)).to.equal(7.0)

    expect(matrix.at(3)).to.equal(2.0)
    expect(matrix.at(4)).to.equal(5.0)
    expect(matrix.at(5)).to.equal(8.0)

    expect(matrix.at(6)).to.equal(3.0)
    expect(matrix.at(7)).to.equal(6.0)
    expect(matrix.at(8)).to.equal(9.0)

  })

})
