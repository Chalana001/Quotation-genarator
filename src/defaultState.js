import { v4 as uuidv4 } from 'uuid';

export const getDefaultState = () => ({
  company: {
    logo: '',
    logoHeight: 60,
    phone: '+94 70 458 9764',
    email: 'ckalhara7277@gmail.com'
  },
  client: {
    name: 'Client Name',
    address: 'Client Address',
    date: new Date().toISOString().split('T')[0]
  },
  hardware: {
    enabled: true,
    title: 'HARDWARE PACKAGES',
    packages: [
      {
        id: uuidv4(),
        title: 'PACKAGE 01 - Smart POS Setup (i5 Touch System)',
        showTotal: true,
        items: [
          { id: uuidv4(), name: 'i5 Touch POS Terminal', qty: 1, unitPrice: 160000, warranty: '1 Year' },
          { id: uuidv4(), name: 'Receipt Printer', qty: 2, unitPrice: 19000, warranty: '1 Year' },
          { id: uuidv4(), name: 'Handheld Scanner', qty: 1, unitPrice: 13000, warranty: '1 Year' }
        ]
      },
      {
        id: uuidv4(),
        title: 'PACKAGE 02 - Budget POS Setup (i3 System)',
        showTotal: true,
        items: [
          { id: uuidv4(), name: 'i3 POS Setup', qty: 1, unitPrice: 40000, warranty: '3 Months' },
          { id: uuidv4(), name: 'Receipt Printer', qty: 2, unitPrice: 19000, warranty: '1 Year' },
          { id: uuidv4(), name: 'Handheld Scanner', qty: 1, unitPrice: 13000, warranty: '1 Year' }
        ]
      }
    ]
  },
  software: {
    enabled: true,
    title: 'SOFTWARE PACKAGES',
    options: [
      { id: uuidv4(), title: 'OPTION 01 - Annual Plan', description: 'First Year:', originalPrice: 75000, price: 45000, isOffer: true, subtext: 'Renewal: Rs. 10,000 / year' },
      { id: uuidv4(), title: 'OPTION 02 - Monthly Plan', description: 'Setup Fee:', price: 12000, isOffer: false, subtext: 'Rs. 3,500 / month' }
    ],
    featuresTitle: 'FEATURES INCLUDED:',
    features: [
      { id: uuidv4(), text: 'Sales & Billing' },
      { id: uuidv4(), text: 'Inventory Management' },
      { id: uuidv4(), text: 'Reports & Analytics' },
      { id: uuidv4(), text: 'User Management' },
      { id: uuidv4(), text: 'Receipt Printing' }
    ]
  },
  benefits: {
    enabled: true,
    title: 'BENEFITS',
    items: [
      { id: uuidv4(), text: 'Lifetime Software Access' },
      { id: uuidv4(), text: 'Easy to Use Interface' },
      { id: uuidv4(), text: 'Designed for Small Food Businesses' }
    ]
  },
  paymentTerms: {
    enabled: true,
    title: 'PAYMENT TERMS',
    items: [
      { id: uuidv4(), text: '50% Advance Required' },
      { id: uuidv4(), text: 'Balance on Completion' }
    ]
  },
  footer: {
    thanks: 'Thank you for choosing ZenSys Solutions.',
    subtext: 'We look forward to empowering your business with smart technology.'
  }
});
