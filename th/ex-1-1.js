/* 
ให้เขียน Function ที่ชื่อว่า findNumberIndex ซึ่งมีคุณสมบัติต่อไปนี้
    - รับ Parameter 2 ตัวคือ numbers และ targetNumber
        1. numbers เป็น Array ที่บรรจุตัวเลข
        2. targetNumber เป็น Number ที่บรรจุตัวเลขที่ต้องการค้นหา
    - Function นี้จะค้นหาว่า numbers มี targetNumber อยู่หรือไม่ และ Return ค่าออกมาดังนี้:
        - หากพบให้ Return หมายเลข Index ของ targetNumber
        - หากไม่พบให้ Return -1
    - เมื่อ Algorithm นี้ทำงาน จะต้องเห็นผลลัพธ์ด้านล่าง
*/

// Start coding here
function findNumberIndex(numbers, targetNumber) {
  let left = 0;
  let right = numbers.length - 1;

  while (left <= right) {
    // หาจุดกึ่งกลาง
    const mid = Math.floor((left + right) / 2);
    const midValue = numbers[mid];

    if (midValue === targetNumber) {
      return mid; // เจอแล้ว! คืนค่า index
    }

    if (midValue < targetNumber) {
      // ค่าตรงกลาง น้อยกว่า เป้าหมาย -> ตัดฝั่งซ้ายทิ้ง (ขยับ left ไป)
      left = mid + 1;
    } else {
      // ค่าตรงกลาง มากกว่า เป้าหมาย -> ตัดฝั่งขวาทิ้ง (ขยับ right ลงมา)
      right = mid - 1;
    }
  }

  return -1; // หาไม่เจอ
}

const sortedNumbers = [5, 12, 18, 23, 34, 45, 56, 67, 78, 89];
console.log(findNumberIndex(sortedNumbers, 67)); // 7
console.log(findNumberIndex(sortedNumbers, 10)); // -1
