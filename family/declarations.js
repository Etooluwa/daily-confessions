// First-person family adaptations in the supplied reading order.
const familyDeclarations = [
  ['Protection and preservation', [
    ['Psalm 91:10', 'No harm will overtake our family, and no disaster will come near our home.', 'NIV'],
    ['Psalm 121:7', 'The Lord keeps us from all harm. He watches over the life of each person in our family.', 'NIV'],
    ['Psalm 121:8', 'The Lord watches over our coming and going, both now and forevermore.', 'NIV'],
    ['Psalm 91:11', 'The Lord commands his angels concerning us to guard us in all our ways.', 'NIV']
  ]],
  ['Health, healing and longevity', [
    ['Exodus 23:25', 'My family and I worship the Lord our God. He blesses our food and water and takes sickness away from among us.', 'NIV'],
    ['Psalm 91:16', 'The Lord satisfies us with long life and shows us his salvation.', 'NIV'],
    ['Psalm 118:17', 'My family and I will not die but live, and together we will proclaim what the Lord has done.', 'NIV']
  ]],
  ['Provision, prosperity and wealth', [
    ['Philippians 4:19', 'Our God meets every need of our family according to the riches of his glory in Christ Jesus.', 'NIV'],
    ['Proverbs 10:22', 'The blessing of the Lord makes us rich, and he adds no sorrow with it.', 'ESV'],
    ['Psalm 112:3', 'Wealth and riches are in our home, and our righteousness endures forever.', 'NIV'],
    ['Psalm 23:1', 'The Lord is our shepherd. Our family lacks nothing.', 'NIV'],
    ['Proverbs 3:10', 'Our barns are filled to overflowing, and our vats brim over with new wine.', 'NIV']
  ]],
  ['Our children and their future', [
    ['Psalm 112:2', 'Our children will be mighty in the land. Their generation will walk uprightly and be blessed.', 'NIV'],
    ['Isaiah 54:13', 'All our children are taught by the Lord, and great is their peace.', 'NIV'],
    ['Isaiah 8:18', 'Here I am with the children the Lord has given me. Together we are signs and wonders in Israel from the Lord of hosts, who dwells in Mount Zion.', 'NKJV'],
    ['Psalm 144:12', 'Our sons flourish in their youth like well-nurtured plants. Our daughters are like graceful pillars carved to beautify a palace.', 'NLT']
  ]],
  ['Divine favour and open doors', [
    ['Psalm 5:12', 'Lord, you bless the righteous. You surround our family with your favour as with a shield.', 'NIV'],
    ['Proverbs 3:4', 'My family and I find favour and good success in the sight of God and people.', 'ESV'],
    ['Psalm 90:17', 'The favour of the Lord our God rests on our family. He establishes the work of our hands. Yes, he establishes the work of our hands.', 'NIV']
  ]],
  ['Generational blessings and legacy', [
    ['Psalm 115:14', 'The Lord causes us to flourish, both us and our children.', 'NIV'],
    ['Isaiah 61:9', 'Our descendants will be known among the nations and our children among the peoples. All who see them will recognize that they are a people the Lord has blessed.', 'NIV']
  ]]
].flatMap(([theme, verses]) => verses.map(([ref, text, version]) => [ref, theme, text, version]))
