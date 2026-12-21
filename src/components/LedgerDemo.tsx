import { useState } from 'react';

type Account = 'current' | 'savings' | 'held' | 'clearing';
type Entry = { id: number; label: string; from: Account; to: Account; amount: number; reverses?: number };

const accounts: { id: Account; label: string }[] = [
  { id: 'current', label: 'Current account' },
  { id: 'savings', label: 'Savings' },
  { id: 'held', label: 'On hold' },
  { id: 'clearing', label: 'Bank clearing' },
];
const nameOf = (id: Account) => accounts.find((a) => a.id === id)!.label;

// Credits are positive, debits negative, so the whole ledger always adds up to zero.
const opening: Record<Account, number> = { current: 265500, savings: 48000, held: 0, clearing: -313500 };
const sampleEntries: Entry[] = [
  { id: 1, label: 'Move to savings', from: 'current', to: 'savings', amount: 12000 },
  { id: 2, label: 'Pay another bank', from: 'current', to: 'clearing', amount: 5000 },
  { id: 3, label: 'Place a hold', from: 'current', to: 'held', amount: 8000 },
  { id: 4, label: 'Release the hold', from: 'held', to: 'current', amount: 8000 },
];

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const money = (n: number) => rupees.format(n).replace('-', '−');

export function LedgerDemo() {
  const [entries, setEntries] = useState<Entry[]>(sampleEntries);
  const [amountText, setAmountText] = useState('5000');
  const [message, setMessage] = useState({ text: 'Post an entry and watch both sides move.', bad: false });

  // Balances are never stored: they are the opening figures plus every entry.
  const balance = { ...opening };
  for (const e of entries) {
    balance[e.from] -= e.amount;
    balance[e.to] += e.amount;
  }
  const total = Object.values(balance).reduce((a, b) => a + b, 0);
  const amount = Number(amountText);
  const largest = Math.max(...Object.values(balance).map(Math.abs));

  const reversed = new Set(entries.map((e) => e.reverses));
  const reversible = [...entries].reverse().find((e) => e.reverses === undefined && !reversed.has(e.id));

  const refuse = (text: string) => setMessage({ text: `Refused: ${text} Nothing was saved.`, bad: true });

  function post(label: string, from: Account, to: Account, value: number, reverses?: number) {
    setEntries([...entries, { id: entries.length + 1, label, from, to, amount: value, reverses }]);
    setMessage({ text: `${label}: ${money(value)} debited from ${nameOf(from)}, credited to ${nameOf(to)}.`, bad: false });
  }

  function spend(label: string, to: Account) {
    if (!Number.isInteger(amount) || amount <= 0) return refuse('enter a whole amount above zero.');
    if (amount > balance.current) return refuse(`only ${money(balance.current)} is available.`);
    post(label, 'current', to, amount);
  }

  function reverse() {
    if (!reversible) return;
    post(`Reversal of entry ${reversible.id}`, reversible.to, reversible.from, reversible.amount, reversible.id);
  }

  return (
    <div className="demo ledger">
      <div className="ledger-accounts">
        {accounts.map((a) => (
          <div key={a.id} className="ledger-account">
            <span>{a.label}</span>
            <b>{money(balance[a.id])}</b>
            <i className={balance[a.id] < 0 ? 'is-debit' : ''} style={{ width: `${(Math.abs(balance[a.id]) / largest) * 100}%` }} />
          </div>
        ))}
        <div className="ledger-total"><span>All accounts together</span><b>{money(total)}</b></div>
      </div>

      <div className="ledger-form">
        <label htmlFor="ledger-amount">Amount in rupees</label>
        <input id="ledger-amount" type="number" inputMode="numeric" min="1" step="1" value={amountText} onChange={(e) => setAmountText(e.target.value)} />
        <div className="ledger-actions">
          <button type="button" onClick={() => spend('Move to savings', 'savings')}>Move to savings</button>
          <button type="button" onClick={() => spend('Place a hold', 'held')}>Place a hold</button>
          <button type="button" disabled={balance.held === 0} onClick={() => post('Release the hold', 'held', 'current', balance.held)}>Release the hold</button>
          <button type="button" onClick={() => spend('Pay another bank', 'clearing')}>Pay another bank</button>
          <button type="button" disabled={!reversible} onClick={reverse}>Reverse the last entry</button>
          <button type="button" className="is-cheat" onClick={() => refuse('a credit without a matching debit does not balance.')}>Create money from nothing</button>
        </div>
      </div>

      <p className={message.bad ? 'ledger-message is-bad' : 'ledger-message'} role="status">{message.text}</p>

      <ol className="ledger-journal" aria-label="Latest journal entries">
        {[...entries].reverse().slice(0, 4).map((e) => (
          <li key={e.id} className={reversed.has(e.id) ? 'is-reversed' : ''}>
            <span>{e.id}</span>
            <span><b>{e.label}</b>{nameOf(e.from)} to {nameOf(e.to)}</span>
            <b>{money(e.amount)}</b>
          </li>
        ))}
      </ol>
      <p className="demo-note">Sample figures. A simplified version of BankTech’s ledger, running in your browser.</p>
    </div>
  );
}
