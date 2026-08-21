import { Article, ArticleCategory } from '../types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Abiding in Quiet Waters: Finding Peace in an Anxious World',
    slug: 'abiding-in-quiet-waters',
    category: 'Devotionals',
    excerpt: 'In the relentless pace of modern life, Psalm 23 reminds us that our true Sabbath rest is found in Christ’s presence, not our productivity.',
    content: `
      <p class="lead">We live in a culture obsessed with velocity. We measure our worth by calendars packed with commitments and notifications demanding our constant attention. Yet, when David penned the Shepherd Psalm, he recorded an eternal rhythm: <em>"He leads me beside quiet waters, He refreshes my soul."</em></p>
      
      <h2>1. The Discarded Rhythm of Rest</h2>
      <p>True Biblical rest is not merely a cessation of physical labor; it is an act of spiritual defiance against the lie that we are the sustainers of our own lives. When Jesus invited His weary disciples, <em>"Come to me, all you who are weary and burdened, and I will give you rest"</em> (Matthew 11:28), He wasn't promising a life free of labor, but a life anchored in His divine strength.</p>

      <blockquote>"Rest is an act of worship because it acknowledges that God works while we sleep." — Pastor John Piper</blockquote>

      <h2>2. Surrendering the Need to Control</h2>
      <p>Why is silence so uncomfortable for modern believers? Because in quietness, the noise of our anxieties and unfulfilled desires grows louder. But quietness is precisely where God's still, small voice reframes our perspective. When we pause, we remember that Christ holds all things together—including our families, ministries, and unresolved tomorrows.</p>

      <h2>3. Practical Steps for Daily Abiding</h2>
      <ul>
        <li><strong>Morning First Fruits:</strong> Dedicate the first 10 minutes of your day to scripture before opening email or social media.</li>
        <li><strong>Scripture Memory:</strong> Write Psalm 23:2-3 on a card and meditate on it during lunch or commute.</li>
        <li><strong>Unplugged Sabbath:</strong> Choose a 4-hour window every weekend to practice intentional digital silence.</li>
      </ul>

      <p>Let us lay down our frantic strivings today. The Chief Shepherd is walking beside you, calling you into stillness.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200',
    authorName: 'Hannah Montgomery',
    authorRole: 'Guest Author & Devotional Writer',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    authorId: 'writer-hannah',
    scriptureRefs: [
      { reference: 'Psalm 23:1-3', verse: 'The LORD is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.' },
      { reference: 'Matthew 11:28', verse: 'Come to me, all you who are weary and burdened, and I will give you rest.' }
    ],
    status: 'PUBLISHED',
    submittedAt: '2026-08-01T10:00:00Z',
    publishedAt: '2026-08-03T14:30:00Z',
    readTime: '4 min read',
    views: 1420,
    amens: 184,
    bookmarksCount: 42,
    comments: [
      {
        id: 'c-1',
        author: 'Deacon Samuel',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        text: 'This spoke directly to my soul this morning. In the middle of pastoral busyness, I needed this reminder to stop striving and abide.',
        date: '2026-08-04T09:12:00Z',
        amens: 12
      },
      {
        id: 'c-2',
        author: 'Grace Miller',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        text: 'The idea that rest is an act of defiance against self-sufficiency is profound. Thank you Hannah!',
        date: '2026-08-05T16:45:00Z',
        amens: 8
      }
    ],
    editorialHistory: [
      {
        id: 'ed-1',
        date: '2026-08-02T11:00:00Z',
        adminName: 'Pastor Elijah (Chief Editor)',
        feedbackText: 'Beautifully written and biblically grounded devotional. Approved for publication!',
        statusRequested: 'PUBLISHED'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'Grace vs. Works: Rediscovering Paul’s Epistles to the Galatians',
    slug: 'grace-vs-works-galatians',
    category: 'Theology',
    excerpt: 'A deep dive into why legalism imperils authentic gospel freedom, and how justification by faith alone transforms our daily walk.',
    content: `
      <p class="lead">Few books in the New Testament burn with as much holy urgency as Paul’s letter to the churches in Galatia. "I am astonished," Paul writes, "that you are so quickly deserting the one who called you to live in the grace of Christ."</p>
      
      <h2>The Temptation of Performance</h2>
      <p>Human nature longs for a spreadsheet Christianity—a checklist of moral accomplishments that allows us to present our own righteousness to a Holy God. But Paul dismantles this illusion with apostolic fire: <em>"We know that a person is not justified by the works of the law, but by faith in Jesus Christ."</em> (Galatians 2:16)</p>

      <h2>Living in Gospel Liberty</h2>
      <p>True grace does not produce spiritual passivity; it ignites passionate love. When we realize our salvation is 100% secured by the cross, obedience transforms from a heavy burden into a joyful gift of gratitude.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1200',
    authorName: 'Dr. Marcus Vance',
    authorRole: 'Theology Contributor & Professor',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    authorId: 'writer-marcus',
    scriptureRefs: [
      { reference: 'Galatians 2:16', verse: 'A person is not justified by the works of the law, but by faith in Jesus Christ.' },
      { reference: 'Ephesians 2:8-9', verse: 'For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God.' }
    ],
    status: 'PUBLISHED',
    submittedAt: '2026-08-05T14:00:00Z',
    publishedAt: '2026-08-07T11:20:00Z',
    readTime: '6 min read',
    views: 2150,
    amens: 312,
    bookmarksCount: 95,
    comments: [],
    editorialHistory: []
  },
  {
    id: 'art-3',
    title: 'Anchored Anchors: Teaching Children Family Devotions That Last',
    slug: 'teaching-children-family-devotions',
    category: 'Family & Youth',
    excerpt: 'Practical, joy-filled strategies for parents seeking to cultivate a vibrant culture of family prayer and Bible storytelling in the home.',
    content: `
      <p class="lead">Passing down faith to the next generation is not about delivering dry lectures—it is about sharing the breathtaking beauty of God’s story around the dinner table.</p>
      
      <h2>Start Small, Stay Consistent</h2>
      <p>Don't aim for a 45-minute seminary lecture. Five minutes of engaging scripture reading and simple prayer after dinner can shape a child’s worldview for decades.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1200',
    authorName: 'Sarah Jenkins',
    authorRole: 'Guest Writer & Children’s Director',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    authorId: 'writer-sarah',
    scriptureRefs: [
      { reference: 'Deuteronomy 6:6-7', verse: 'These commandments that I give you today are to be on your hearts. Impress them on your children.' }
    ],
    status: 'PENDING_REVIEW',
    submittedAt: '2026-08-12T16:20:00Z',
    readTime: '5 min read',
    views: 84,
    amens: 14,
    bookmarksCount: 5,
    comments: [],
    editorialHistory: [],
    aiReviewSummary: {
      overallAssessment: 'A heart-warming and practical guide for parents. Tone is encouraging and highly actionable.',
      theologicalCheck: 'Strong biblical foundation grounded in Deuteronomy 6:6-7 covenantal family worship.',
      keyStrengths: [
        'Relatable parenting scenarios',
        'Clear 3-step action points',
        'Gospel-centered approach rather than moralism'
      ],
      suggestedEdits: [
        'Include a brief sample 5-minute prayer template for bedtime.'
      ]
    }
  },
  {
    id: 'art-4',
    title: 'When Prayers Feel Unanswered: Hope in the Silence of God',
    slug: 'hope-in-the-silence-of-god',
    category: 'Prayer & Faith',
    excerpt: 'Exploring the mystery of divine waiting, the Psalms of lament, and why God’s silence is not His absence.',
    content: `
      <p class="lead">David cried out in Psalm 13: <em>"How long, LORD? Will you forget me forever?"</em> If you have ever felt like your prayers bounce off the ceiling, you are standing in a long line of faithful believers throughout redemptive history.</p>
      <h2>The Ministry of Waiting</h2>
      <p>Waiting stretches our faith muscles. When God delays His response, He is often working a deeper work of transformation in our hearts.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=1200',
    authorName: 'Nathaniel Cole',
    authorRole: 'Guest Author & Pastoral Intern',
    authorAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    authorId: 'writer-nathaniel',
    scriptureRefs: [
      { reference: 'Psalm 13:1-2', verse: 'How long, LORD? Will you forget me forever? How long will you hide your face from me?' },
      { reference: 'Isaiah 40:31', verse: 'Those who hope in the LORD will renew their strength. They will soar on wings like eagles.' }
    ],
    status: 'REVISION_REQUESTED',
    submittedAt: '2026-08-10T12:00:00Z',
    readTime: '5 min read',
    views: 45,
    amens: 9,
    bookmarksCount: 2,
    comments: [],
    editorialHistory: [
      {
        id: 'ed-rev-1',
        date: '2026-08-11T14:30:00Z',
        adminName: 'Pastor Elijah (Chief Editor)',
        feedbackText: 'Great personal testimony and powerful topic! Please expand section 2 to include a reference to Habakkuk 3:17-19 on praising God even in trial, and add a few scripture callout blocks.',
        statusRequested: 'REVISION_REQUESTED',
        suggestedEdits: [
          'Add verse Habakkuk 3:17-19',
          'Softening tone around "unanswered prayer" to clarify God always hears.'
        ]
      }
    ]
  },
  {
    id: 'art-5',
    title: 'Reasonable Faith: Addressing Doubts with Gentle Apologetics',
    slug: 'reasonable-faith-gentle-apologetics',
    category: 'Apologetics',
    excerpt: 'Peter commands us to offer a defense for our hope with gentleness and respect. Here is how to engage honest questions without defensiveness.',
    content: `
      <p class="lead">Apologetics is not about winning arguments; it is about winning hearts to Christ. In a secular age, honest questions deserve thoughtful, biblically sound answers.</p>
      <h2>Gentleness as a Defense</h2>
      <p>1 Peter 3:15 gives us both the content ("reason for the hope") and the manner ("gentleness and respect"). Truth without love offends unnecessarily; love without truth misleads.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1200',
    authorName: 'Dr. Marcus Vance',
    authorRole: 'Theology Contributor & Professor',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    authorId: 'writer-marcus',
    scriptureRefs: [
      { reference: '1 Peter 3:15', verse: 'Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have. But do this with gentleness and respect.' }
    ],
    status: 'PUBLISHED',
    submittedAt: '2026-07-28T09:00:00Z',
    publishedAt: '2026-07-30T10:00:00Z',
    readTime: '7 min read',
    views: 3100,
    amens: 420,
    bookmarksCount: 140,
    comments: [],
    editorialHistory: []
  }
];

export const CATEGORIES: { name: ArticleCategory; description: string; count: number; iconName: string }[] = [
  { name: 'Devotionals', description: 'Daily reflections for personal abiding in scripture', count: 18, iconName: 'BookOpen' },
  { name: 'Theology', description: 'Deep biblical doctrine and historic Christian thought', count: 12, iconName: 'Scroll' },
  { name: 'Christian Living', description: 'Applying faith in work, relationships, and culture', count: 24, iconName: 'HeartHandshake' },
  { name: 'Prayer & Faith', description: 'Cultivating communion with God through intercession', count: 15, iconName: 'Sparkles' },
  { name: 'Apologetics', description: 'Defending the gospel with truth, grace, and reason', count: 9, iconName: 'Shield' },
  { name: 'Worship & Arts', description: 'Glorying God through music, beauty, and creativity', count: 7, iconName: 'Music' },
  { name: 'Family & Youth', description: 'Nurturing godly homes, marriages, and children', count: 11, iconName: 'Home' },
];

export const DAILY_VERSE = {
  reference: 'Colossians 3:16',
  verse: 'Let the message of Christ dwell among you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit, singing to God with gratitude in your hearts.',
  theme: 'Scripture-Filled Fellowship'
};
