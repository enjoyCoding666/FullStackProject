// ============================================
// 04 - 对象 (Objects)
// 运行方式：node 04-objects.js
// ============================================

// 1. 创建对象：用 { 键: 值 } 的形式
const student = {
  name: "小明",
  age: 18,
  city: "上海",
};

// 2. 访问属性：点号 或 中括号
console.log("姓名：", student.name);
console.log("年龄：", student["age"]);

// 3. 修改和新增属性
student.age = 19;        // 修改已有属性
student.grade = "高三";   // 新增属性
console.log("更新后：", student);

// 4. 对象里可以放函数，叫“方法”；this 指向对象本身
const dog = {
  name: "旺财",
  bark() {
    return `${this.name} 在汪汪叫！`;
  },
};
console.log(dog.bark());

// 5. 解构：一次性取出多个属性
const { name, age } = student;
console.log(`解构：${name}，${age} 岁`);
