// One verse for every day of the year, in calendar order (January 1 first).
// 366 entries: 29 February is included for leap years, and is the 60th entry.
window.DAILY_REFS = [
  // January
  "Genesis 1:1", "Genesis 1:27", "Exodus 14:14", "Exodus 15:2", "Numbers 6:24", "Numbers 6:25",
  "Deuteronomy 31:6", "Deuteronomy 31:8", "Joshua 24:14", "Joshua 24:15", "Judges 6:12", "Ruth 1:16",
  "1 Samuel 16:7", "1 Samuel 12:24", "2 Samuel 22:31", "1 Kings 19:12", "1 Chronicles 16:11",
  "2 Chronicles 7:14", "Ezra 7:10", "Nehemiah 8:10", "Esther 4:14", "Job 19:25", "Job 23:10",
  "Psalms 1:2", "Psalms 3:3", "Psalms 4:8", "Psalms 16:11", "Psalms 18:2", "Psalms 19:14",
  "Psalms 23:1", "Psalms 23:4",
  // February
  "Psalms 27:1", "Psalms 27:14", "Psalms 28:7", "Psalms 29:11", "Psalms 30:5", "Psalms 34:8",
  "Psalms 34:18", "Psalms 37:4", "Psalms 37:5", "Psalms 40:1", "Psalms 42:11", "Psalms 46:1",
  "Psalms 46:10", "Psalms 51:10", "Psalms 55:22", "Psalms 56:3", "Psalms 62:1", "Psalms 63:1",
  "Psalms 68:19", "Psalms 73:26", "Psalms 84:11", "Psalms 90:12", "Psalms 91:1", "Psalms 91:11",
  "Psalms 91:15", "Psalms 94:19", "Psalms 100:5", "Psalms 103:2", "Psalms 103:12",
  // March
  "Psalms 105:1", "Psalms 107:1", "Psalms 111:10", "Psalms 118:24", "Psalms 119:105",
  "Psalms 119:11", "Psalms 119:9", "Psalms 121:1", "Psalms 121:2", "Psalms 126:5", "Psalms 127:1",
  "Psalms 130:5", "Psalms 136:1", "Psalms 139:14", "Psalms 139:23", "Psalms 143:8", "Psalms 145:18",
  "Psalms 147:3", "Proverbs 3:5", "Proverbs 3:6", "Proverbs 4:23", "Proverbs 9:11", "Proverbs 10:12",
  "Proverbs 11:25", "Proverbs 12:25", "Proverbs 14:12", "Proverbs 15:1", "Proverbs 16:3",
  "Proverbs 16:9", "Proverbs 16:18", "Proverbs 17:17",
  // April
  "Proverbs 18:10", "Proverbs 18:21", "Proverbs 19:21", "Proverbs 20:24", "Proverbs 22:6",
  "Proverbs 27:17", "Proverbs 31:25", "Ecclesiastes 3:1", "Ecclesiastes 4:9", "Ecclesiastes 4:12",
  "Ecclesiastes 7:8", "Ecclesiastes 9:10", "Ecclesiastes 11:9", "Ecclesiastes 12:13", "Isaiah 1:18",
  "Isaiah 26:3", "Isaiah 30:15", "Isaiah 30:21", "Isaiah 40:8", "Isaiah 40:29", "Isaiah 40:31",
  "Isaiah 41:10", "Isaiah 41:13", "Isaiah 43:1", "Isaiah 43:2", "Isaiah 43:19", "Isaiah 44:22",
  "Isaiah 46:4", "Isaiah 53:5", "Isaiah 55:8",
  // May
  "Isaiah 55:9", "Isaiah 55:11", "Isaiah 58:11", "Isaiah 64:8", "Jeremiah 1:5", "Jeremiah 17:7",
  "Jeremiah 17:8", "Jeremiah 17:9", "Jeremiah 29:11", "Jeremiah 29:13", "Jeremiah 31:3",
  "Jeremiah 33:3", "Lamentations 3:22", "Lamentations 3:23", "Lamentations 3:25", "Ezekiel 36:26",
  "Ezekiel 36:27", "Daniel 3:17", "Daniel 2:20", "Hosea 6:6", "Joel 2:12", "Amos 5:24", "Micah 6:8",
  "Micah 7:7", "Nahum 1:7", "Habakkuk 2:4", "Habakkuk 3:19", "Zephaniah 3:17", "Zechariah 4:6",
  "Malachi 3:10", "Haggai 2:9",
  // June
  "Malachi 3:20", "Matthew 5:3", "Matthew 5:4", "Matthew 5:5", "Matthew 5:6", "Matthew 5:7",
  "Matthew 5:8", "Matthew 5:9", "Matthew 5:14", "Matthew 5:16", "Matthew 5:44", "Matthew 6:33",
  "Matthew 6:34", "Matthew 7:7", "Matthew 7:12", "Matthew 11:28", "Matthew 11:29", "Matthew 11:30",
  "Matthew 16:24", "Matthew 16:26", "Matthew 18:20", "Matthew 19:26", "Matthew 22:37",
  "Matthew 22:39", "Matthew 25:21", "Matthew 28:19", "Matthew 28:20", "Mark 9:23", "Mark 10:27",
  "Mark 11:24",
  // July
  "Mark 12:30", "Luke 1:37", "Luke 2:10", "Luke 2:11", "Luke 6:31", "Luke 6:38", "Luke 9:23",
  "Luke 10:27", "Luke 11:9", "Luke 12:15", "Luke 12:48", "Luke 15:7", "Luke 19:10", "John 1:1",
  "John 1:14", "John 1:12", "John 3:16", "John 3:17", "John 3:30", "John 4:24", "John 6:35",
  "John 8:12", "John 8:32", "John 10:10", "John 10:11", "John 10:27", "John 11:25", "John 13:34",
  "John 13:35", "John 14:1", "John 14:6",
  // August
  "John 14:27", "John 15:5", "John 15:13", "John 15:12", "John 16:33", "John 20:31", "Acts 1:8",
  "Acts 2:21", "Acts 2:38", "Acts 4:12", "Acts 16:31", "Acts 17:28", "Acts 20:35", "Romans 5:5",
  "Romans 3:23", "Romans 5:1", "Romans 5:8", "Romans 6:23", "Romans 8:1", "Romans 8:28",
  "Romans 8:31", "Romans 8:38", "Romans 8:39", "Romans 10:9", "Romans 10:13", "Romans 12:1",
  "Romans 12:2", "Romans 12:12", "Romans 12:21", "Romans 15:13", "Romans 15:4",
  // September
  "1 Corinthians 2:9", "1 Corinthians 6:19", "1 Corinthians 10:13", "1 Corinthians 13:4",
  "1 Corinthians 13:7", "1 Corinthians 13:13", "1 Corinthians 15:57", "1 Corinthians 15:58",
  "1 Corinthians 16:13", "2 Corinthians 4:16", "2 Corinthians 4:18", "2 Corinthians 5:7",
  "2 Corinthians 5:17", "2 Corinthians 5:21", "2 Corinthians 9:7", "2 Corinthians 12:9",
  "2 Corinthians 3:17", "Galatians 2:20", "Galatians 5:1", "Galatians 5:22", "Galatians 6:9",
  "Galatians 6:2", "Ephesians 2:8", "Ephesians 2:10", "Ephesians 3:20", "Ephesians 4:29",
  "Ephesians 4:32", "Ephesians 5:20", "Ephesians 6:10", "Ephesians 6:11",
  // October
  "Philippians 1:6", "Philippians 1:21", "Philippians 2:3", "Philippians 2:13", "Philippians 3:13",
  "Philippians 3:14", "Philippians 4:4", "Philippians 4:6", "Philippians 4:7", "Philippians 4:8",
  "Philippians 4:13", "Philippians 4:19", "Colossians 3:2", "Colossians 3:12", "Colossians 3:17",
  "Colossians 3:23", "Colossians 4:6", "1 Thessalonians 5:16", "1 Thessalonians 5:17",
  "1 Thessalonians 5:18", "2 Thessalonians 3:16", "1 Timothy 4:12", "1 Timothy 6:6",
  "1 Timothy 6:12", "2 Timothy 1:7", "2 Timothy 2:15", "2 Timothy 3:16", "2 Timothy 4:7",
  "Titus 3:5", "Hebrews 4:16", "Hebrews 10:23",
  // November
  "Hebrews 11:1", "Hebrews 11:6", "Hebrews 12:1", "Hebrews 12:2", "Hebrews 12:11", "Hebrews 13:5",
  "Hebrews 13:8", "Hebrews 13:6", "James 1:2", "James 1:5", "James 1:17", "James 1:19", "James 1:22",
  "James 2:17", "James 4:7", "James 4:8", "James 4:10", "James 5:16", "James 3:17", "1 Peter 1:7",
  "1 Peter 2:9", "1 Peter 3:15", "1 Peter 4:8", "1 Peter 5:7", "1 Peter 5:10", "2 Peter 1:3",
  "2 Peter 3:9", "1 John 1:9", "1 John 2:17", "1 John 3:18",
  // December
  "1 John 4:7", "1 John 4:8", "1 John 4:18", "1 John 4:19", "1 John 5:4", "1 John 5:14", "Jude 1:24",
  "Revelation 3:20", "Revelation 21:4", "Revelation 21:5", "Revelation 22:20", "Revelation 2:10",
  "Revelation 1:8", "Psalms 118:1", "Psalms 100:4", "Psalms 34:1", "Psalms 33:12", "Psalms 138:8",
  "Psalms 121:7", "Psalms 37:7", "Psalms 92:1", "Psalms 96:1", "Psalms 98:1", "Luke 2:14",
  "Luke 2:7", "Isaiah 9:6", "Micah 5:2", "Luke 1:45", "Galatians 4:4", "Psalms 150:6",
  "Ecclesiastes 3:11"
];
