Each employee is `[id, department, salary]`. Return the ids, ascending, of everyone paid **strictly more** than the average salary of **their own** department:

```sql
SELECT e.id FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees WHERE department = e.department)
ORDER BY e.id;
```

## Constraints

- Up to 10^5 employees; salaries up to 10^6.
