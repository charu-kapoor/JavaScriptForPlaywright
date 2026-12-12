import { test, expect } from '@playwright/test';

class Employee {
    private salary = 5000;
}

test('Verify employee salary', async () => {
    const emp = new Employee();
    expect(emp.salary).toBe(5000);
});