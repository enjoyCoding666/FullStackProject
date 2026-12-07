
// ==============================
// 1. 基本类型
// ==============================



let userName: string = "张三";
let age: number = 25;
let isLogin: boolean = true;

console.log("姓名：", userName);
console.log("年龄：", age);
console.log("是否登录：", isLogin);


// ==============================
// 2. 数组类型
// ==============================

let names: string[] = ["张三", "李四", "王五"];
let scores: number[] = [90, 85, 95];

names.push("赵六");

console.log("姓名列表：", names);
console.log("成绩列表：", scores);


// ==============================
// 3. 对象类型
// ==============================

let user: {
    id: number;
    name: string;
    age?: number;
} = {
    id: 1001,
    name: "张三",
    age: 25
};

console.log("用户信息：", user);
console.log("用户姓名：", user.name);


// ==============================
// 4. any 类型
// ==============================

let anyData: any = 100;

anyData = "hello";
anyData = true;

console.log("any 数据：", anyData);


// ==============================
// 5. unknown 类型
// ==============================

let unknownData: unknown = "TypeScript";

if (typeof unknownData === "string") {
    console.log("字符串长度：", unknownData.length);
}


// ==============================
// 6. 联合类型
// ==============================

let userId: number | string;

userId = 1001;
console.log("用户ID：", userId);

userId = "1001";
console.log("用户ID：", userId);


// ==============================
// 7. 类型推导
// ==============================

let price = 99.9;

console.log("商品价格：", price);
