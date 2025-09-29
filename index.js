/*
  ДЗ 9.1. Сумма зарплат

  Дізнатись суму всіх зарплат користувачів:

  Об'єкт може містити невідому кількість департаментів та співробітників
*/

const company = {
  sales: [
    {
      name: 'John',
      salary: 1000
    },
    {
      name: 'Alice',
      salary: 600
    }
  ],
  development: {
    web: [
      {
        name: 'Peter',
        salary: 2000
      },
      {
        name: 'Alex',
        salary: 1800
      }],
    internals: [
      {
        name: 'Jack',
        salary: 1300
      }
    ]
  }
}

function getTotalSalaries(department) {
  if (Array.isArray(department)) {
    return department.reduce((sum, employee) => sum + employee.salary, 0);
  }

  let total = 0;
  for (let subDepartment of Object.values(department)) {
    total += getTotalSalaries(subDepartment);
  }
  return total;
}

console.log('Сумма зарплат = ', getTotalSalaries(company));
