function Account(owner) {
  this.owner = owner;
  this.balance = 0;
  this.history = [];
}
Account.prototype.deposit = function (amount) {
  this.balance += amount;
  this.history.push(amount);
};
Account.prototype.withdraw = function (amount) {
  if (amount > this.balance) { this.history.push(0); return false; }
  this.balance -= amount;
  this.history.push(-amount);
  return true;
};
function runAccounts(ops) {
  const accounts = {};
  const out = [];
  for (const op of ops) {
    const [cmd, name, arg] = op.split(" ");
    if (cmd === "open") accounts[name] = new Account(name);
    else if (cmd === "deposit") accounts[name].deposit(Number(arg));
    else if (cmd === "withdraw") out.push(accounts[name].withdraw(Number(arg)) ? "ok" : "declined");
    else if (cmd === "balance") out.push(String(accounts[name].balance));
    else if (cmd === "count") out.push(String(accounts[name].history.length));
  }
  return out;
}
