// Main tasks of the canteen app, checked the way you use them: typing in boxes and pressing buttons.
const { test, expect } = require('@playwright/test');

const TODAY = '2026-11-11T10:00:00+05:30';

// the big number on a summary tile, found by its heading
const tile = (scope, label) => scope.locator(
  `xpath=.//div[contains(concat(" ", normalize-space(@class), " "), " stat ")][div[@class="label" and normalize-space()="${label}"]]/div[@class="value"]`);

async function openPage(page, hash) {
  await page.goto('/index.html#' + hash);
  await expect(page.locator('#view')).not.toBeEmpty();
}

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(TODAY));
  // the app must never reach the internet during tests (no cloud sync)
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:4173)/, r => r.abort());
  page.on('dialog', d => d.accept());
  page.on('pageerror', e => { throw e; });
});

async function addExpense(page, { desc, amount, vendor, paidNow }) {
  await openPage(page, 'expenses');
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  const row = modal.locator('.bulk-row').first();
  await row.locator('[data-f=desc]').fill(desc);
  await row.locator('[data-f=amount]').fill(String(amount));
  if (vendor) {
    await row.locator('[data-f=vendorId]').selectOption({ label: vendor });
    if (paidNow != null) await row.locator('[data-f=paidNow]').fill(String(paidNow));
  }
  await modal.getByRole('button', { name: 'Save all' }).click();
  await expect(modal).toBeHidden();
}

async function addVendor(page, name) {
  await openPage(page, 'vendors');
  await page.getByRole('button', { name: '+ Add vendor' }).click();
  const modal = page.getByRole('dialog', { name: 'Add vendor' });
  await modal.getByLabel('Vendor name').fill(name);
  await modal.getByRole('button', { name: 'Save' }).click();
  await expect(modal).toBeHidden();
}

test('daily sales are saved and added up', async ({ page }) => {
  await openPage(page, 'daily');
  await page.getByLabel('Cash received').fill('5000');
  await page.getByLabel('Online / UPI received').fill('2000');
  await page.getByRole('button', { name: 'Save sales' }).click();
  await expect(page.getByRole('status')).toHaveText('Sales saved');

  await openPage(page, 'dashboard');
  await expect(page.getByTestId('today-net')).toHaveText('₹7,000');
  await expect(page.getByTestId('today-business')).toContainText('₹7,000');
  await expect(page.getByRole('button', { name: /Today's entry.*Sales entered/ })).toBeVisible();

  // still there after closing and reopening the app
  await page.reload();
  await expect(page.getByTestId('today-net')).toHaveText('₹7,000');
});

test('dashboard lists what needs attention and the daily steps show progress', async ({ page }) => {
  await addVendor(page, 'Ramesh Dairy');
  await addExpense(page, { desc: 'Paneer', amount: 1500, vendor: 'Ramesh Dairy', paidNow: 0 });
  await openPage(page, 'dashboard');
  const todo = page.locator('.todo');
  await expect(todo.getByText("Today's sales are not entered yet")).toBeVisible();
  await expect(todo.locator('li', { hasText: 'Pending to vendors' })).toContainText('₹1,500');
  await expect(page.getByTestId('today-net')).toHaveText('-₹1,500');

  // "Enter now" goes to today's Daily Entry, where Sales is the next step and Expenses is done
  await todo.locator('li', { hasText: "Today's sales" }).getByRole('button', { name: /Enter now/ }).click();
  await expect(page.locator('#pageTitle')).toHaveText('Daily Entry');
  const steps = page.getByRole('navigation', { name: 'Sections of the day' });
  await expect(steps.getByRole('button', { name: /Sales/ })).toHaveAttribute('aria-current', 'step');
  await expect(steps.getByRole('button', { name: /Expenses \(done\)/ })).toBeVisible();

  await page.getByLabel('Cash received').fill('3000');
  await page.getByRole('button', { name: 'Save sales' }).click();
  await expect(steps.getByRole('button', { name: /Sales \(done\)/ })).toBeVisible();
  await expect(page.locator('#daySummary .hero-num')).toHaveText('₹1,500');
});

test('an expense shows in the list and the month total', async ({ page }) => {
  await addExpense(page, { desc: '20 L milk', amount: 800 });
  await expect(page.locator('#view table').getByText('20 L milk')).toBeVisible();
  await expect(tile(page, 'Total expenses')).toHaveText('₹800');
});

test('vendor bill on credit, then a part payment', async ({ page }) => {
  await addVendor(page, 'Ramesh Dairy');
  await addExpense(page, { desc: 'Paneer', amount: 1500, vendor: 'Ramesh Dairy', paidNow: 0 });

  await openPage(page, 'vendors');
  await page.getByRole('row', { name: /Ramesh Dairy/ }).getByText('Ramesh Dairy').click();
  const ledger = page.getByRole('dialog', { name: /Ramesh Dairy/ });
  await expect(tile(ledger, 'Pending')).toHaveText('₹1,500');

  await ledger.getByRole('button', { name: 'Record payment' }).click();
  const pay = page.getByRole('dialog', { name: 'Pay Ramesh Dairy' });
  await expect(pay.getByLabel('Amount paid *')).toHaveValue('1500');
  await pay.getByLabel('Amount paid *').fill('1000');
  await pay.getByRole('button', { name: 'Save' }).click();

  await expect(tile(page.getByRole('dialog', { name: /Ramesh Dairy/ }), 'Pending')).toHaveText('₹500');
});

// on a phone the list shows one line per customer; + Credit is in the sheet behind it
async function giveCredit(page) {
  const inRow = page.getByRole('button', { name: '+ Credit', exact: true });
  if (await inRow.isVisible()) return inRow.click();
  await page.locator('#view tr.clickable').first().click();
  await page.getByRole('button', { name: '+ Give credit' }).click();
}

test('customer credit and payment keep the right balance', async ({ page }) => {
  await openPage(page, 'credit');
  await page.getByRole('button', { name: '+ Add customer' }).click();
  const add = page.getByRole('dialog', { name: 'Add regular customer' });
  await add.getByLabel('Customer name *').fill('Suresh');
  await add.getByRole('button', { name: 'Save' }).click();

  await giveCredit(page);
  const credit = page.getByRole('dialog', { name: 'Give credit to Suresh' });
  await credit.getByLabel('Amount *').fill('300');
  await credit.getByLabel('What was taken').fill('Lunch for a week');
  await credit.getByRole('button', { name: 'Save' }).click();
  await expect(tile(page, 'Total to collect')).toHaveText('₹300');

  if (page.viewportSize().width < 760) await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click(); // back to the list
  await page.getByRole('button', { name: 'Payment', exact: true }).click();
  const payment = page.getByRole('dialog', { name: 'Payment from Suresh' });
  await expect(payment.getByLabel('Amount *')).toHaveValue('300');
  await payment.getByLabel('Amount *').fill('100');
  await payment.getByRole('button', { name: 'Save' }).click();
  await expect(tile(page, 'Total to collect')).toHaveText('₹200');
  await expect(tile(page, 'Collected')).toHaveText('₹100');
});

test('udhaar is not profit until it is paid back, and the emergency fund is kept apart from the owners', async ({ page }) => {
  // a customer takes ₹300 on udhaar: business and profit don't change
  await openPage(page, 'credit');
  await page.getByRole('button', { name: '+ Add customer' }).click();
  const add = page.getByRole('dialog', { name: 'Add regular customer' });
  await add.getByLabel('Customer name *').fill('Suresh');
  await add.getByRole('button', { name: 'Save' }).click();
  await giveCredit(page);
  const credit = page.getByRole('dialog', { name: 'Give credit to Suresh' });
  await credit.getByLabel('Amount *').fill('300');
  await credit.getByRole('button', { name: 'Save' }).click();
  expect(await page.evaluate(() => [dayFigures(today()).business, dayFigures(today()).net])).toEqual([0, 0]);

  // paying ₹100 back counts on that day
  if (page.viewportSize().width < 760) await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click(); // back to the list
  await page.getByRole('button', { name: 'Payment', exact: true }).click();
  const payment = page.getByRole('dialog', { name: 'Payment from Suresh' });
  await payment.getByLabel('Amount *').fill('100');
  await payment.getByRole('button', { name: 'Save' }).click();
  expect(await page.evaluate(() => dayFigures(today()).business)).toBe(100);

  // money put in the fund is not an owner's drawing, but leaves less to share
  await openPage(page, 'fund');
  await page.getByRole('button', { name: '+ Put money in' }).click();
  const fund = page.getByRole('dialog', { name: 'Put money in the emergency fund' });
  await fund.getByLabel('Amount *').fill('40');
  await fund.getByRole('button', { name: 'Save' }).click();
  await expect(tile(page, 'Money in the fund now')).toHaveText('₹40');
  expect(await page.evaluate(() => { const f = dayFigures(today()); return [f.withdrawn, f.toFund, f.left]; })).toEqual([0, 40, 60]);
});

test('an old "Recurring Account" owner becomes the emergency fund', async ({ page }) => {
  await openPage(page, 'owners');
  const after = await page.evaluate(async () => {
    S.owners.push({ id: 'o1', name: 'Asha', share: 100 }, { id: 'o2', name: 'Recurring Account', share: 0 });
    S.ownerTx.push({ id: 't1', ownerId: 'o2', type: 'withdraw', amount: 2000, date: today(), month: thisMonth() },
      { id: 't2', ownerId: 'o1', type: 'withdraw', amount: 1500, date: today(), month: thisMonth() });
    render();
    return { owners: S.owners.map(o => o.name), fund: S.fundTx.map(t => t.id + ':' + t.amount), drawn: dayFigures(today()).withdrawn };
  });
  expect(after).toEqual({ owners: ['Asha'], fund: ['fund-t1:2000'], drawn: 1500 });
});

test('owners and helpers pages take a custom date range', async ({ page }) => {
  await openPage(page, 'owners');
  await page.getByRole('button', { name: 'Custom range' }).click();
  await expect(page.locator('#view h2').filter({ hasText: 'Drawings ·' })).toBeVisible();
  await openPage(page, 'helpers');
  await page.getByRole('button', { name: 'Weekly' }).click();
  await expect(page.locator('#view h2').filter({ hasText: 'Paid to helpers · Week of' })).toBeVisible();
});

test('profit report: sales minus expenses', async ({ page }) => {
  await openPage(page, 'daily');
  await page.getByLabel('Cash received').fill('5000');
  await page.getByLabel('Online / UPI received').fill('2000');
  await page.getByRole('button', { name: 'Save sales' }).click();
  await expect(page.getByRole('status')).toHaveText('Sales saved');
  await addExpense(page, { desc: 'Gas cylinder', amount: 800 });

  await openPage(page, 'reports');
  await expect(tile(page, 'Business')).toHaveText('₹7,000');
  await expect(tile(page, 'All expenses')).toHaveText('₹800');
  await expect(tile(page, 'Net profit')).toHaveText('₹6,200');
  await expect(tile(page, 'Profit margin')).toHaveText('89%');
  await expect(tile(page, 'Left after owners')).toHaveText('₹6,200');
});

test('expenses, vendors, credit, items and bills follow the chosen period', async ({ page }) => {
  await addExpense(page, { desc: 'Gas cylinder', amount: 950 });
  const period = page.getByRole('group', { name: 'Period' });
  // this week: shown
  await period.getByRole('button', { name: 'Weekly' }).click();
  await expect(page.locator('#view table').getByText('Gas cylinder')).toBeVisible();
  await expect(tile(page, 'Total expenses')).toHaveText('₹950');
  // the week before: not shown
  await page.getByRole('button', { name: 'Previous week' }).click();
  await expect(tile(page, 'Total expenses')).toHaveText('₹0');
  // custom range, last 30 days: shown again
  await period.getByRole('button', { name: 'Custom range' }).click();
  await page.getByLabel('Quick pick').selectOption({ label: 'Last 30 days' });
  await expect(tile(page, 'Total expenses')).toHaveText('₹950');
  // every other page has its own picker
  for (const hash of ['vendors', 'credit', 'items', 'bills']) {
    await openPage(page, hash);
    await expect(page.getByRole('group', { name: 'Period' }).getByRole('button', { name: 'Custom range' })).toBeVisible();
  }
  await expect(page.getByRole('group', { name: 'Period' }).getByRole('button', { name: 'All time' })).toHaveAttribute('aria-pressed', 'true');
});

test('adding expenses: category follows the description, Enter goes description → amount → next row', async ({ page }) => {
  await openPage(page, 'expenses');
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  const rows = modal.locator('.bulk-row');

  await rows.nth(0).locator('[data-f=desc]').fill('Chapati (350)');
  await expect(rows.nth(0).locator('[data-f=category]')).toHaveValue('Chapati, Pav & Bhakri');
  await rows.nth(0).locator('[data-f=desc]').press('Enter');
  await expect(rows.nth(0).locator('[data-f=amount]')).toBeFocused();
  await page.keyboard.type('350');
  await page.keyboard.press('Enter');
  await expect(rows.nth(1).locator('[data-f=desc]')).toBeFocused();

  // a category picked by hand is kept, whatever is typed after
  await rows.nth(1).locator('[data-f=category]').selectOption('Miscellaneous');
  await rows.nth(1).locator('[data-f=desc]').fill('Pepsi 2 box');
  await expect(rows.nth(1).locator('[data-f=category]')).toHaveValue('Miscellaneous');
  await rows.nth(2).locator('[data-f=desc]').fill('Pepsi 2 box');
  await expect(rows.nth(2).locator('[data-f=category]')).toHaveValue('Cold Drinks & Beverages');
});

test('an item whose price changes daily asks for today\'s price', async ({ page }) => {
  await openPage(page, 'items');
  await page.getByRole('button', { name: '+ Add item' }).click();
  const add = page.getByRole('dialog', { name: 'Add menu item' });
  await add.getByLabel('Item name').fill('Surmai Fry');
  await add.getByLabel('Selling price').fill('300');
  await add.getByLabel(/Price changes every day/).check();
  await add.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#view table').getByText('price changes daily')).toBeVisible();

  // today: sold 4 at ₹350
  await openPage(page, 'daily');
  const price = page.getByLabel('Surmai Fry price today');
  await expect(price).toHaveValue('300');
  await page.getByLabel('Surmai Fry quantity').fill('4');
  await price.fill('350');
  await page.getByRole('button', { name: 'Save item quantities' }).click();
  await expect(page.getByRole('status')).toHaveText('Item sales saved');
  await expect(page.locator('#step-items')).toContainText('Items value: ₹1,400');

  // next day: the box starts at the last price used
  await page.getByRole('button', { name: 'Next day' }).click();
  await expect(page.getByLabel('Surmai Fry price today')).toHaveValue('350');
});

// add expenses on a chosen day: rows = [[description, amount], …]
async function addExpensesOn(page, date, rows) {
  await openPage(page, 'expenses');
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  await modal.getByLabel('Date (for all rows)').fill(date);
  for (let i = 0; i < rows.length; i++) {
    await modal.locator('.bulk-row').nth(i).locator('[data-f=desc]').fill(rows[i][0]);
    await modal.locator('.bulk-row').nth(i).locator('[data-f=amount]').fill(String(rows[i][1]));
  }
  await modal.getByRole('button', { name: 'Save all' }).click();
  await expect(modal).toBeHidden();
}

test('deleting shows Undo instead of asking, and Undo puts it back', async ({ page }) => {
  let asked = false;
  page.on('dialog', () => { asked = true; });
  await addExpense(page, { desc: 'Gas cylinder', amount: 950 });
  await page.locator('#view tr', { hasText: 'Gas cylinder' }).getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#view table').getByText('Gas cylinder')).toHaveCount(0);
  await expect(page.locator('.toast')).toContainText('Deleted expense');
  await page.locator('.toast').getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('#view table').getByText('Gas cylinder')).toBeVisible();
  await expect(tile(page, 'Total expenses')).toHaveText('₹950');
  expect(asked).toBe(false);
});

test('the same expense twice on one day asks before adding it again', async ({ page }) => {
  await addExpense(page, { desc: 'Pav (30)', amount: 480 });
  let message = '';
  page.removeAllListeners('dialog');
  page.on('dialog', d => { message = d.message(); d.dismiss(); });
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  await modal.locator('.bulk-row').first().locator('[data-f=desc]').fill('pav (30)');
  await modal.locator('.bulk-row').first().locator('[data-f=amount]').fill('480');
  await modal.getByRole('button', { name: 'Save all' }).click();
  await expect.poll(() => message).toContain('Already entered');
  await expect(modal).toBeVisible(); // said no: nothing added
});

test('usual items: one tap, quantity in brackets fills the amount, odd rates are pointed out', async ({ page }) => {
  await addExpensesOn(page, '2026-11-09', [['Chapati (350)', 1575]]);
  await addExpensesOn(page, '2026-11-10', [['Chapati (400)', 1800]]);
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  await modal.locator('.quick-add').getByRole('button', { name: 'Chapati' }).click();
  const row = modal.locator('.bulk-row').first();
  await expect(row.locator('[data-f=desc]')).toHaveValue('Chapati ()');
  await expect(row.locator('[data-f=desc]')).toBeFocused();
  await page.keyboard.type('300');
  await expect(row.locator('[data-f=desc]')).toHaveValue('Chapati (300)');
  await expect(row.locator('[data-f=amount]')).toHaveValue('1350');
  await expect(row.locator('[data-f=category]')).toHaveValue('Chapati, Pav & Bhakri');
  await row.locator('[data-f=amount]').fill('1800');
  await expect(row.locator('.bulk-note')).toContainText('usually');
});

test('an amount can be typed as a sum (400+150+700), in the amount box or in the description', async ({ page }) => {
  await openPage(page, 'expenses');
  await page.getByRole('button', { name: '+ Add expense' }).click();
  const modal = page.getByRole('dialog', { name: 'Add expenses' });
  const rows = modal.locator('.bulk-row');

  // a sum in the amount box: the row shows the total, the sheet total adds it up
  await rows.nth(0).locator('[data-f=desc]').fill('Chicken');
  await rows.nth(0).locator('[data-f=amount]').fill('400+150+700');
  await expect(rows.nth(0).locator('.bulk-note')).toContainText('400 + 150 + 700 = ₹1,250');

  // a sum in the description fills the amount by itself
  await rows.nth(1).locator('[data-f=desc]').fill('Mutton 1200+800');
  await expect(rows.nth(1).locator('[data-f=amount]')).toHaveValue('2000');
  await expect(modal.locator('#bulkTotal')).toContainText('₹3,250');

  await modal.getByRole('button', { name: 'Save all' }).click();
  await expect(modal).toBeHidden();
  await expect(tile(page, 'Total expenses')).toHaveText('₹3,250');
  // the list keeps how the amount was added up
  await expect(page.locator('#view table').getByText('400 + 150 + 700')).toBeVisible();

  // other amount boxes take sums too, and a half-typed sum can't be saved
  await openPage(page, 'daily');
  const cash = page.locator('form[data-form=sales] [name=cash]');
  await cash.fill('5000+2500+');
  expect(await cash.evaluate(el => el.validity.valid)).toBe(false);
  await cash.fill('5000+2500');
  await expect(cash.locator('xpath=following-sibling::small[1]')).toHaveText('= ₹7,500');
});

test('shortcut hints can be hidden', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the phone app shows no shortcut hints');
  await openPage(page, 'dashboard');
  await expect(page.locator('#nav .key').first()).toBeVisible();
  await openPage(page, 'settings');
  await page.getByLabel(/Show keyboard shortcut hints/).uncheck();
  await expect(page.locator('#nav .key').first()).toBeHidden();
  await page.reload();
  await expect(page.locator('#nav .key').first()).toBeHidden();
});

test('a helper\'s history: any month, the total received and the salary left to pay', async ({ page }) => {
  await openPage(page, 'helpers');
  await page.evaluate(async () => {
    S.helpers.push({ id: 'h1', name: 'Rahul', salary: 9000, from: '2025-01-01' }, { id: 'h2', name: 'Sunil', salary: 5000, from: '2026-11-01' });
    // a stray old bill must not make a salary due for that month
    S.expenses.push({ id: 'e0', date: '2026-02-01', category: 'Other', desc: 'Old bill', amount: 10, paidBy: 'business' });
    S.helperTx.push({ id: 'a', helperId: 'h1', date: '2026-10-05', type: 'bonus', amount: 100, month: '2026-10' },
      { id: 'b', helperId: 'h1', date: '2026-11-02', type: 'salary', amount: 8000, month: '2026-10' },
      { id: 'c', helperId: 'h1', date: '2026-11-05', type: 'bonus', amount: 200, month: '2026-11' },
      { id: 'd', helperId: 'h2', date: '2026-11-05', type: 'bonus', amount: 77, month: '2026-11' });
    await save(); render();
  });
  await page.locator('#view tbody tr', { hasText: 'Rahul' }).first().locator('b').first().click();
  const sheet = page.getByRole('dialog', { name: 'Rahul' });
  await expect(tile(sheet, 'Received in November 2026')).toHaveText('₹200');
  await expect(tile(sheet, 'Total received')).toHaveText('₹8,300');
  await expect(tile(sheet, 'Salary left to pay')).toHaveText('₹10,000');
  await expect(sheet.locator('tr[data-month]')).toHaveCount(2);
  await expect(sheet.locator('.entries tbody tr')).toHaveCount(1);

  // another month: from the list or with the arrows
  await sheet.locator('tr[data-month="2026-10"]').click();
  await expect(tile(sheet, 'Received in October 2026')).toHaveText('₹8,100');
  await expect(sheet.locator('.entries tbody tr')).toHaveCount(2);

  // the rest of that month's salary, and back to the history
  await sheet.getByRole('button', { name: 'Pay salary' }).click();
  const pay = page.getByRole('dialog', { name: 'Pay salary – Rahul' });
  await expect(pay.getByLabel('Amount')).toHaveValue('1000');
  await expect(pay.getByLabel('Counts toward salary of')).toHaveValue('2026-10');
  await pay.getByRole('button', { name: 'Save' }).click();
  await expect(tile(sheet, 'Received in October 2026')).toHaveText('₹9,100');
  await expect(tile(sheet, 'Salary left to pay')).toHaveText('₹9,000');
  await sheet.locator('.entries tbody tr', { hasText: '₹100' }).getByRole('button', { name: 'Delete' }).click();
  await expect(tile(sheet, 'Received in October 2026')).toHaveText('₹9,000');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(tile(sheet, 'Received in October 2026')).toHaveText('₹9,100');
  await sheet.getByRole('button', { name: 'Close' }).click();
  await expect(sheet).toBeHidden();
});

test('an owner\'s history: taken in a month, taken in total and left to be paid', async ({ page }) => {
  await openPage(page, 'owners');
  await page.evaluate(async () => {
    S.owners.push({ id: 'o1', name: 'Asha', share: 50 }, { id: 'o2', name: 'Meera', share: 50 });
    S.sales.push({ id: 's1', date: '2026-10-10', cash: 10000, online: 0 }, { id: 's2', date: '2026-11-10', cash: 6000, online: 0 });
    S.expenses.push({ id: 'e1', date: '2026-11-03', category: 'Vegetables', desc: 'Onions', amount: 300, paidBy: 'o1' });
    S.ownerTx.push({ id: 'a', ownerId: 'o1', date: '2026-10-11', type: 'withdraw', amount: 1000, month: '2026-10' },
      { id: 'b', ownerId: 'o1', date: '2026-11-02', type: 'share', amount: 4000, month: '2026-10' },
      { id: 'c', ownerId: 'o1', date: '2026-11-10', type: 'withdraw', amount: 500, month: '2026-11' });
    await save(); render();
  });
  await page.locator('#view tbody tr', { hasText: 'Asha' }).first().getByRole('button', { name: 'History' }).click();
  const sheet = page.getByRole('dialog', { name: 'Asha' });
  await expect(tile(sheet, 'Taken in November 2026')).toHaveText('₹500');
  await expect(tile(sheet, 'Total taken')).toHaveText('₹5,500');
  // October 4,500 − 4,000 · November 2,600 so far · 300 from the own pocket
  await expect(tile(sheet, 'Left to be paid')).toHaveText('₹3,400');
  await expect(sheet).toContainText('November 2026 is still running');
  await expect(sheet.locator('.entries')).toContainText('Onions');

  await sheet.getByRole('button', { name: 'Previous month' }).click();
  await expect(tile(sheet, 'Taken in October 2026')).toHaveText('₹5,000');
  await expect(sheet.getByRole('button', { name: 'Previous month' })).toBeFocused();
  await sheet.getByRole('button', { name: 'Pay share' }).click();
  const pay = page.getByRole('dialog', { name: 'Pay month-end profit share' });
  await expect(pay.getByLabel('Amount')).toHaveValue('500');
  await pay.getByRole('button', { name: 'Save' }).click();
  await expect(tile(sheet, 'Total taken')).toHaveText('₹6,000');
  await expect(tile(sheet, 'Left to be paid')).toHaveText('₹2,900');

  await sheet.getByRole('button', { name: 'Repay own pocket' }).click();
  await page.getByRole('dialog', { name: 'Repay owner for pocket expenses' }).getByRole('button', { name: 'Save' }).click();
  await expect(tile(sheet, 'Left to be paid')).toHaveText('₹2,600');
  await expect(tile(sheet, 'Total taken')).toHaveText('₹6,000');
});

test('amount left after the owners take their cut', async ({ page }) => {
  await openPage(page, 'owners');
  await page.getByRole('button', { name: '+ Add owner' }).click();
  const add = page.getByRole('dialog', { name: 'Add owner' });
  await add.getByLabel(/name/i).first().fill('Nitin');
  await add.getByLabel(/share/i).fill('100');
  await add.getByRole('button', { name: 'Save' }).click();

  await openPage(page, 'daily');
  await page.getByLabel('Cash received').fill('5000');
  await page.getByRole('button', { name: 'Save sales' }).click();
  await expect(page.getByRole('status')).toHaveText('Sales saved');
  const took = page.locator('form[data-form=withdraw]');
  await took.getByLabel('Amount taken').fill('1500');
  await took.getByRole('button', { name: 'Add' }).click();

  await openPage(page, 'dashboard');
  await expect(page.getByTestId('today-owners')).toContainText('₹1,500');
  await expect(page.getByTestId('today-left')).toContainText('₹3,500');
  const week = page.locator('.card', { hasText: 'This week' });
  await expect(week.locator('.period > div', { hasText: 'Left after owners' }).locator('.value')).toHaveText('₹3,500');
  await openPage(page, 'reports');
  await expect(tile(page, 'Left after owners')).toHaveText('₹3,500');
});

/* ---------- graphs and movement ---------- */

// a few days of entries, put straight into the app: [date, sales, [[category, amount], …]]
const DAYS = [
  ['2026-11-02', 9000, [['Meat and Fish', 3000]]],
  ['2026-11-05', 4000, [['Vegetables', 5000]]],
  ['2026-11-10', 8000, [['Milk & Dairy', 1000], ['Meat and Fish', 2000]]]
];
const putDays = (page, days) => page.evaluate(async days => {
  for (const [date, cash, spent] of days) {
    S.sales.push({ date, cash, online: 0, note: '' });
    for (const [category, amount] of spent) S.expenses.push({ id: date + category, date, category, desc: category + ' bill', amount, paidBy: 'business', files: [] });
  }
  await save(); render();
}, days);
// what is moving on the page right now
const moving = page => page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length + document.querySelectorAll('.viz.intro').length);

test('the dashboard line graph and pie follow the chosen days, and the pie opens the entries behind it', async ({ page }) => {
  await openPage(page, 'dashboard');
  await putDays(page, DAYS);
  const profit = page.getByRole('region', { name: 'Net profit' }), spent = page.getByRole('region', { name: 'Where the money went' });
  await expect(profit.locator('.value')).toHaveText('₹10,000');
  await expect(profit.getByRole('img', { name: /Line graph/ })).toBeVisible();
  await expect(spent.locator('.pie-mid')).toContainText('₹11,000');
  await expect(spent.locator('.pie-row')).toHaveCount(3);

  await page.getByRole('button', { name: '7 days' }).click();
  await expect(page.getByRole('button', { name: '7 days' })).toHaveAttribute('aria-pressed', 'true');
  await expect(profit.locator('.value')).toHaveText('₹4,000');
  await expect(spent.locator('.pie-mid')).toContainText('₹8,000');
  await expect(spent.locator('.pie-row').first()).toContainText('Vegetables');

  await spent.locator('.pie-row', { hasText: 'Meat and Fish' }).click();
  await expect(page.locator('#pageTitle')).toHaveText('Expenses');
  const list = page.locator('#view table');
  await expect(list.getByText('Meat and Fish bill')).toHaveCount(1); // the one of 2 Nov is before these 7 days
  await expect(list.getByText('Vegetables bill')).toHaveCount(0);
});

test('the graph line starts at the first entries and waits for the ones of today', async ({ page }) => {
  await openPage(page, 'dashboard');
  await putDays(page, DAYS);
  const graph = page.getByRole('region', { name: 'Net profit' }).getByRole('img');
  // nothing is entered for today (11 Nov) yet: no drop to ₹0 at the end
  await expect(graph).toHaveAccessibleName(/0?2 Nov.* to .*10 Nov.*from ₹6,000 to ₹5,000/);
  await putDays(page, [['2026-11-11', 2500, []]]);
  await expect(graph).toHaveAccessibleName(/0?2 Nov.* to .*11 Nov.*from ₹6,000 to ₹2,500/);
});

test('a part of the pie stays lit while the mouse is on its row', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone has no mouse');
  await openPage(page, 'dashboard');
  await putDays(page, DAYS);
  await page.locator('.pie-row').nth(1).hover();
  await expect(page.locator('.pie-fig path.on')).toHaveCount(1);
  await page.waitForTimeout(1000); // the pie has finished moving by now
  await expect(page.locator('.pie-fig path.on')).toHaveCount(1);
});

test('things move only when a figure changed, and not at all when the device asks for less motion', async ({ page }) => {
  await openPage(page, 'dashboard');
  await putDays(page, DAYS);
  await expect.poll(() => moving(page)).toBe(0);
  // the page is drawn again after every save: with the same figures nothing may play again
  const shapes = () => page.evaluate(() => [...document.querySelectorAll('.viz path')].map(p => p.getAttribute('d')).join());
  const before = await shapes();
  await page.evaluate(() => render());
  expect(await moving(page)).toBe(0);
  expect(await shapes()).toBe(before);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.viz-line svg').first()).toBeVisible();
  expect(await moving(page)).toBe(0);
  await page.getByRole('button', { name: '7 days' }).click();
  expect(await moving(page)).toBe(0);
  await expect(page.getByRole('region', { name: 'Net profit' }).locator('.value')).toHaveText('₹4,000');
});

/* ---------- the page behind the menu and popups ---------- */

// scrolls the way people do: a finger on the phone, the wheel on the computer
async function scrollAt(page, isMobile, x, y, by) {
  if (!isMobile) {
    await page.mouse.move(x, y);
    await page.mouse.wheel(0, by);
  } else {
    const cdp = await page.context().newCDPSession(page);
    const finger = (type, at) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: Math.round(x), y: Math.round(at) }] });
    await finger('touchStart', y);
    for (let i = 1; i <= 12; i++) await finger('touchMove', y - by * i / 12);
    await finger('touchEnd');
    await cdp.detach();
  }
  // a flick lets the page glide on for a moment: wait until it has stopped
  let last = -1;
  await expect.poll(async () => { const was = last; last = await page.evaluate(() => scrollY); return last === was; }, { intervals: [150] }).toBe(true);
}

test('the page behind the open menu or a popup stays where it is', async ({ page, isMobile }) => {
  await openPage(page, 'expenses');
  await putDays(page, Array.from({ length: 10 }, (_, i) => [`2026-11-${String(i + 1).padStart(2, '0')}`, 5000, [['Meat and Fish', 900], ['Vegetables', 400], ['Milk & Dairy', 300]]]));
  const at = () => page.evaluate(() => Math.round(scrollY));

  await page.getByRole('button', { name: '+ Add expense' }).click();
  const popup = page.getByRole('dialog', { name: 'Add expenses' });
  await expect(popup).toBeVisible();
  await scrollAt(page, isMobile, 200, 600, 200);
  await scrollAt(page, isMobile, 200, 30, 20); // beside the popup
  expect(await at()).toBe(0);
  await page.keyboard.press('Escape');
  await expect(popup).toBeHidden();
  await scrollAt(page, isMobile, 300, 600, 300);
  const start = await at();
  expect(start).toBeGreaterThan(50); // with the popup closed the page moves again

  if (!isMobile) return; // on the computer the menu is part of the page
  const menu = page.locator('#sidebar');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(menu).toHaveClass(/open/);
  await scrollAt(page, isMobile, 130, 600, 200); // a finger on the menu, up and down
  await scrollAt(page, isMobile, 200, 60, 40); // and beside it
  expect(await at()).toBe(start);
  // a tap beside the menu closes it and presses nothing on the page
  await page.touchscreen.tap(200, 40);
  await expect(menu).not.toHaveClass(/open/);
  await expect(page.locator('#pageTitle')).toHaveText('Expenses');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await scrollAt(page, isMobile, 200, 300, -150);
  expect(await at()).toBeLessThan(start);
  // a sheet is closed by pulling it down
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(menu).toHaveClass(/open/);
  await page.waitForTimeout(450);
  await scrollAt(page, isMobile, 200, await menu.evaluate(el => el.getBoundingClientRect().top + 20), -300);
  await expect(menu).not.toHaveClass(/open/);
  // turning the phone sideways with the menu open: the menu is part of the page there, and nothing stays locked
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(menu).toHaveClass(/open/);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(menu).not.toHaveClass(/open/);
  const sideways = await at();
  await scrollAt(page, isMobile, 600, 100, -150);
  expect(await at()).not.toBe(sideways);
});

test('the emergency fund shows how it has grown', async ({ page }) => {
  await openPage(page, 'fund');
  await page.evaluate(async () => {
    S.fundTx.push({ id: 'f1', date: '2026-11-09', type: 'in', amount: 1000, note: '' }, { id: 'f2', date: '2026-11-10', type: 'in', amount: 2000, note: '' });
    await save(); render();
  });
  await expect(page.locator('.card', { hasText: 'How the fund has grown' }).getByRole('img')).toHaveAccessibleName(/from ₹1,000 to ₹3,000/);
});

test('every button and box has a name screen readers can read', async ({ page }) => {
  await addVendor(page, 'Ramesh Dairy');
  // a filled-in day, so every Daily Entry step shows its "done" state
  await addExpense(page, { desc: 'Paneer', amount: 1500, vendor: 'Ramesh Dairy', paidNow: 0 });
  await openPage(page, 'daily');
  await page.getByLabel('Cash received').fill('3000');
  await page.getByRole('button', { name: 'Save sales' }).click();
  await expect(page.getByRole('status')).toHaveText('Sales saved');
  for (const hash of ['dashboard', 'daily', 'expenses', 'vendors', 'helpers', 'owners', 'fund', 'credit', 'items', 'bills', 'reports', 'settings']) {
    await openPage(page, hash);
    // the page title is never cut off by the buttons next to it
    expect(await page.locator('#pageTitle').evaluate(el => el.scrollWidth - el.clientWidth), `title of the ${hash} page`).toBeLessThanOrEqual(0);
    const unnamed = await page.evaluate(() => {
      const visible = el => el.offsetParent !== null || el.getClientRects().length > 0;
      // a box needs a label (or aria-label); a button needs text or aria-label
      const named = el => (el.getAttribute('aria-label') || el.getAttribute('title') || '').trim() ||
        (el.tagName === 'BUTTON' && el.textContent.trim()) ||
        (el.id && document.querySelector(`label[for="${el.id}"]`)) || el.closest('label');
      return [...document.querySelectorAll('button, input:not([type=hidden]), select, textarea')]
        .filter(el => visible(el) && !named(el))
        .map(el => el.outerHTML.slice(0, 120));
    });
    expect(unnamed, `on the ${hash} page`).toEqual([]);
    // nothing sticks out past the screen edge (that would zoom the whole page out on a phone)
    const tooWide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(tooWide, `page width on the ${hash} page`).toBeLessThanOrEqual(0);
  }
});

test('vendor list works with the keyboard alone', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard check is for the computer');
  await addVendor(page, 'Ramesh Dairy');
  await openPage(page, 'vendors');
  const row = page.getByRole('row', { name: /Ramesh Dairy/ });
  await row.focus();
  await page.keyboard.press('Enter');
  const ledger = page.getByRole('dialog', { name: /Ramesh Dairy/ });
  await expect(ledger).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(ledger).toBeHidden();
});

/* a stand-in for the cloud, shared by the "devices" of a test */
function fakeCloud() {
  const rows = new Map();
  let clock = Date.parse('2026-11-11T04:30:00Z');
  const json = (r, body, status = 200) => r.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  return {
    rows,
    put(kind, key, data) { rows.set(kind + '/' + key, { kind, key, data, deleted: !data, updated_at: new Date(clock += 1000).toISOString() }); },
    async connect(page) {
      await page.route('https://cloud.test/**', async r => {
        const url = new URL(r.request().url());
        if (url.pathname.startsWith('/auth/')) return json(r, { access_token: 'a', refresh_token: 'r', expires_in: 3600 });
        if (r.request().method() === 'POST') { for (const x of r.request().postDataJSON()) this.put(x.kind, x.key, x.data); return json(r, {}); }
        const since = (url.searchParams.get('updated_at') || '').replace('gte.', '');
        const off = +url.searchParams.get('offset');
        json(r, [...rows.values()].filter(x => !since || x.updated_at >= since).sort((a, b) => (a.updated_at < b.updated_at ? -1 : 1)).slice(off, off + 1000));
      });
      await page.goto('/index.html#settings');
      const form = page.locator('form:has([name=url])');
      for (const [n, v] of [['url', 'https://cloud.test'], ['key', 'k'], ['email', 'test@example.com'], ['password', 'test']]) await form.locator(`[name=${n}]`).fill(v);
      await form.getByRole('button', { name: /Sign in/ }).click();
      await expect(page.locator('#syncBtn')).toContainText('Synced');
    }
  };
}
const fundOf = page => page.evaluate(() => S.fundTx.map(t => `${t.id}:${t.type}:${t.amount}`).sort());

test('emergency fund entries survive cloud sync, also with devices on an older version', async ({ page, browser }) => {
  const cloud = fakeCloud();
  // left over from 1.8.0: one entry still there, one an even older device had wiped
  cloud.put('fundTx', 'kept', { id: 'kept', date: '2026-11-10', type: 'in', amount: 2000, note: '' });
  cloud.put('fundTx', 'wiped', null);
  await cloud.connect(page);
  await page.evaluate(async () => { S.fundTx.push({ id: 'wiped', date: today(), type: 'in', amount: 1000, note: '' }, { id: 'used', date: today(), type: 'out', amount: 500, note: '' }); await cloud.sync(); });
  expect(await fundOf(page)).toEqual(['kept:in:2000', 'used:out:500', 'wiped:in:1000']);
  // older versions erase kinds they don't know, so the fund must never be sent as one
  expect([...cloud.rows.values()].filter(r => r.kind === 'fundTx').length).toBe(2);

  const context = await browser.newContext();
  const other = await context.newPage();
  await cloud.connect(other);
  expect(await fundOf(other)).toEqual(await fundOf(page));

  // a real delete reaches the other device and does not come back; unknown kinds are left alone
  cloud.put('newerThing', 'n1', { id: 'n1' });
  await page.evaluate(async () => { S.fundTx = S.fundTx.filter(t => t.id !== 'kept'); await cloud.sync(); await cloud.sync(); });
  await other.evaluate(() => cloud.sync());
  expect(await fundOf(other)).toEqual(['used:out:500', 'wiped:in:1000']);
  expect(await fundOf(page)).toEqual(['used:out:500', 'wiped:in:1000']);
  expect(cloud.rows.get('newerThing/n1').deleted).toBe(false);
  await context.close();
});

test('a day entered under the wrong date can be moved, and single entries edited', async ({ page }) => {
  await openPage(page, 'daily');
  await page.evaluate(async () => {
    S.helpers.push({ id: 'h1', name: 'Rahul' }); S.owners.push({ id: 'o1', name: 'Asha', share: 100 });
    // 4 Dec: only the sales went in on the right day; everything else was typed in under 5 Dec
    S.sales.push({ date: '2026-12-04', cash: 27200, online: 63170, note: '' }, { date: '2026-12-05', cash: 0, online: 0, note: '' });
    S.expenses.push({ id: 'e1', date: '2026-12-05', category: 'Gas / Fuel', desc: 'Gas Cylinder', amount: 4800, paidBy: 'business', files: [] });
    S.helperTx.push({ id: 'b1', date: '2026-12-05', helperId: 'h1', type: 'bonus', amount: 200, month: '2026-12' });
    S.ownerTx.push({ id: 'w1', date: '2026-12-05', ownerId: 'o1', type: 'withdraw', amount: 3000, month: '2026-12' });
    S.fundTx.push({ id: 'f1', date: '2026-12-05', type: 'in', amount: 3000, note: '' });
    UI.date = '2026-12-05'; await save(); render();
  });
  await page.getByRole('button', { name: /Move day/ }).click();
  const dlg = page.getByRole('dialog', { name: /Move entries of/ });
  await expect(dlg.getByLabel('Move to')).toHaveValue('2026-12-04');
  await expect(dlg).toContainText('empty – it will be removed');
  await dlg.getByRole('button', { name: 'Move', exact: true }).click();
  await expect(page.locator('.toast')).toContainText('Moved 5 entries from 05 Dec 2026 to 04 Dec 2026');
  const day = d => page.evaluate(d => { const f = dayFigures(d); return [f.business, f.expenses, f.bonus, f.withdrawn, f.toFund, S.sales.filter(s => s.date === d).length]; }, d);
  expect(await day('2026-12-04')).toEqual([90370, 4800, 200, 3000, 3000, 1]);
  expect(await day('2026-12-05')).toEqual([0, 0, 0, 0, 0, 0]);
  // Undo puts everything back where it was
  await page.locator('.toast').getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.toast')).toHaveText('Put back');
  expect(await day('2026-12-05')).toEqual([0, 4800, 200, 3000, 3000, 1]);
  await expect(page.locator('#daySummary')).toContainText('05 Dec 2026'); // and the page is on that day again

  // one entry on the wrong day: Edit changes its date
  await page.locator('#step-bonus').getByRole('button', { name: 'Edit' }).click();
  const edit = page.getByRole('dialog', { name: 'Edit bonus' });
  await edit.getByLabel('Date *').fill('2026-12-06');
  await edit.getByRole('button', { name: 'Save' }).click();
  expect(await page.evaluate(() => S.helperTx.map(t => t.date + ' ' + t.amount))).toEqual(['2026-12-06 200']);
});
