export default [
  {
    id: 'chat001',
    sessionId: 'session123',
    userId: 2, // Corresponds to john.doe
    timestamp: '2024-05-20T10:00:00Z',
    messages: [
      { type: 'user', text: 'Hello, AI. Can you help me with a sales report?' },
      { type: 'ai', text: 'Of course, John! What kind of sales report are you looking for?' },
      { type: 'user', text: 'I need the Q1 sales figures for the North American region.' },
      { type: 'ai', text: 'Certainly. Fetching Q1 sales data for North America... Here it is: Revenue $1.2M, Units Sold: 5,000.' },
    ],
    status: 'completed',
  },
  {
    id: 'chat002',
    sessionId: 'session124',
    userId: 1, // Corresponds to admin
    timestamp: '2024-05-21T11:30:00Z',
    messages: [
      { type: 'user', text: 'What are the current server load statistics?' },
      { type: 'ai', text: 'Checking server load... CPU: 45%, Memory: 60%, Network: 30Mbps.' },
      { type: 'user', text: 'Are there any alerts?' },
      { type: 'ai', text: 'No critical alerts at the moment. One minor warning regarding disk space on server EU-02.' },
    ],
    status: 'ongoing',
  },
  {
    id: 'chat003',
    sessionId: 'session125',
    userId: 3, // Corresponds to jane.smith
    timestamp: '2024-05-22T14:15:00Z',
    messages: [
      { type: 'user', text: 'Can you draft an email to a new lead?' },
      { type: 'ai', text: 'Sure, Jane. What are the key points you want to include?' },
      // More messages can be added here
    ],
    status: 'pending_user_input',
  },
];
