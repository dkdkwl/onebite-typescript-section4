
// 함수를 설명하는 가장 좋은 방법은
// 어떤 매개변수를 받고, 어떤 결과값을 반환하는지 이야기하는 것
// 매개변수 타입은 (변수명: 타입), 반환값 타입은 함수명 뒤에 ): 타입 으로 명시

function func(a:number,b:number):number{
    return a+b;
}

// 화살표 함수의 타입을 정의하는 방법
// 일반 함수와 동일하게 매개변수와 반환값 타입을 명시

const add=(a:number,b:number):number =>a+b;

// 함수의 매개변수 종류
//
// 1. 필수 매개변수 (Required Parameter)
//    - 반드시 값을 전달해야 하는 매개변수
//    - 타입만 명시: (변수명: 타입)
//    - 호출 시 빠뜨리면 오류 발생
//
// 2. 기본값 매개변수 (Default Parameter)
//    - 값을 전달하지 않으면 기본값이 사용되는 매개변수
//    - (변수명 = 기본값) 형태로 선언
//    - name = "이정환" → 인수 생략 시 "이정환"으로 동작
//
// 3. 선택적 매개변수 (Optional Parameter)
//    - 전달해도 되고 안 해도 되는 매개변수
//    - 변수명 뒤에 ? 를 붙여 선언: (변수명?: 타입)
//    - 값이 없으면 undefined가 됨
//    - 반드시 필수 매개변수 뒤에 위치해야 함
//    - 사용 전 typeof 등으로 undefined 체크 필요

function introduce(name = "이정환",age:number, tall?: number){
    console.log(`name : ${name}`);
    console.log(`age : ${age}`);
    // tall은 선택적 매개변수이므로 undefined일 수 있음
    // 따라서 number 타입인지 확인 후 사용해야 안전
    if(typeof tall ==="number"){
        console.log(`tall : ${tall+10}`);
    }
    console.log(`tall : ${tall}`);
}
introduce("이정환", 27, 175); // tall 전달 O → number로 처리
introduce("이정환", 27);      // tall 생략 O → undefined로 처리


function getSum(...rest: number[]): number {
    let sum = 0;
    rest.forEach((it) => {
        sum += it;
    });
    return sum;
}


getSum(1,2,3);
getSum(1,2,3,4,5,);