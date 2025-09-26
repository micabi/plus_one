// const digits = [ 1, 2, 3 ];
// [1,2,4]

// const digits = [4,3,2,1];
// [4,3,2,2]

// const digits = [ 9 ];
// [1,0]

// const digits = [ 9, 9 ];
// [1, 0, 0]

// const digits = [ 0, 0, 0 ];

const digits = [ 6, 1, 4, 5, 3, 9, 0, 1, 9, 5, 1, 8, 6, 7, 0, 5, 5, 4, 3 ];

function plusOne ( digits: number[] ) {

  // 最後のインデックス
  const lastIndex: number = digits.length - 1;

  console.log( `lastIndex: `, lastIndex, `digit[lastIndex]: `, `${ digits[ lastIndex ] }` );


  for ( let i: number = lastIndex; i >= 0; i-- ) {

    if ( digits[ i ]! !== 9 ) { // 9でなかったら
      digits[ i ]! += 1; // 最後の要素に1を足して
      console.log( digits );
      return digits; // 返す
    } else { // 9だったら
      digits[ i ]! = 0; // 0にして
    }
  }

  digits.unshift( 1 ); // ループを抜けたら先頭に1を追加して

  console.log( digits );
  return digits; // 返す
};

plusOne( digits );
// console.log( plusOne( digits ) );