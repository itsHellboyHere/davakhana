// Shop details in one place. Change these and the whole site updates.
export const shop = {
  name: 'Dava Lane',
  url: 'https://example.com',
  address: ['Shop 4, Station Road', 'Near the clock tower'],
  hours: [
    ['Monday to Saturday', '8 am to 10 pm'],
    ['Sunday', '9 am to 2 pm'],
  ],
  // Sample licence. The number has DEMO in it so it can't match a real pharmacy.
  // For a real client, replace every value with what is printed on their certificate.
  licence: {
    number: 'RLF20-DEMO-000427',
    details: [
      ['Name of the pharmacy', 'Dava Lane'],
      ['Licence holder', 'Dava Lane Medicals'],
      ['Licence type', 'Retail drug licence (Form 20)'],
      ['Issued by', 'Sample Drug Licensing Office'],
      ['Issue date', '12 Mar 2025'],
      ['Valid until', '11 Mar 2030'],
    ],
  },
  stockUpdated: 'today at 9:30 am',
  // WhatsApp number with country code, digits only, e.g. '91XXXXXXXXXX'.
  // Empty: WhatsApp opens and asks who to send the list to.
  whatsapp: '',
};
