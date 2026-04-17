const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { escapeCsvCell, formatProductsCsv } = require('../server/utils/csvExport');
const { slugify } = require('../server/utils/slugify');

describe('utils (csvExport & slugify)', () => {
  it('escapes commas and quotes in CSV cells and renders header rows', () => {
    assert.equal(escapeCsvCell('USB, "Pro"'), '"USB, ""Pro"""');
    const csv = formatProductsCsv([
      { _id: '1', name: 'Mouse, Wireless', category: 'Tech', price: 25, stock: 8 },
    ]);
    assert.equal(
      csv,
      'id,name,category,price,stock\n1,"Mouse, Wireless",Tech,25.00,8',
    );
  });

  it('normalizes product names into URL-friendly slugs', () => {
    assert.equal(slugify('  USB-C Hub 7-in-1! '), 'usb-c-hub-7-in-1');
  });
});
