# 配列で与えられた数値のうち、最後の要素に+1した配列を返す処理

```typescript
const digits = [ 1, 2, 3 ];
// Output: [1,2,4]

const digits = [4,3,2,1];
// Output: [4,3,2,2]

const digits = [ 9 ];
// Output: [1,0]

const digits = [ 9, 9 ];
// Output:[1, 0, 0]

const digits = [ 0, 0, 0 ];
// Output: [0, 0, 1]

const digits = [ 6, 1, 4, 5, 3, 9, 0, 1, 9, 5, 1, 8, 6, 7, 0, 5, 5, 4, 3 ];
// Output: [ 6, 1, 4, 5, 3, 9, 0, 1, 9, 5, 1, 8, 6, 7, 0, 5, 5, 4, 4 ]
```

配列を後ろから走破する。9 → 10になるところだけunshiftで配列の先頭に1を加える。

```typescript
function plusOne ( digits: number[] ): number[] {
  // 最後のインデックス
  const lastIndex: number = digits.length - 1;

  console.log( `lastIndex: `, lastIndex, `digit[lastIndex]: `, `${ digits[ lastIndex ] }` );

  for ( let i: number = lastIndex; i >= 0; i-- ) {

    if ( digits[ i ]! !== 9 ) { // 9でなかったら
      digits[ i ]! += 1; // 最後の要素に1を足して
      console.log( digits );
      return digits; // 関数の処理から出て値を返す
    } else { // 9だったら
      digits[ i ]! = 0; // 0にして
    }

  }

  digits.unshift( 1 ); // ループを抜けたら先頭に1を追加して

  console.log( digits );
  return digits; // 返す
}
```