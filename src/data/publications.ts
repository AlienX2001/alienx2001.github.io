type Paper = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  booktitle: string;
  publishedYear?: number;
  series?: string;
  volume?: number;
  pages: string;
  publisher: string;
  isbn: string;
  summary: string;
  url: string;
  doi?: string;
  pdf?: string;
  slides?: string;
};

export type Publication = Paper & { publishedYear: number; bibtex: string };

const records: Paper[] = [
  {
    id: 'open-harmony',
    title: "SoK: History Doesn't Repeat Itself, but Android Design-Level Vulnerabilities Rhyme in OpenHarmony",
    authors: [
      'Hongkai Chen', 'Yuqing Yang', 'Chao Wang', 'Arpit Nandi', 'Moritz Schloegel',
      'Tiffany Bao', 'Ruoyu Wang', 'Adam Doupé', 'Zhiqiang Lin', 'Yan Shoshitaishvili',
    ],
    venue: 'USENIX Security',
    year: 2026,
    booktitle: '35th USENIX Security Symposium',
    pages: '2641–2664',
    publisher: 'USENIX Association',
    isbn: '978-1-939133-58-8',
    summary: 'We reviewed 116 publications to identify design flaws in Android. Of the 46 flaws we could test in OpenHarmony, 24 also affected the versions we studied.',
    url: 'https://www.usenix.org/conference/usenixsecurity26/presentation/chen-hongkai',
    pdf: 'https://www.usenix.org/system/files/usenixsecurity26-chen-hongkai.pdf',
  },
  {
    id: 'watson',
    title: 'Every Sherlock Needs a Watson: Practical Semi-realtime Attack Elaboration System',
    authors: ['Zeya Umayya', 'Arpit Nandi', 'Amartyo Roy', 'Sambuddho Chakravarty'],
    venue: 'NSS',
    year: 2024,
    booktitle: 'Network and System Security',
    publishedYear: 2025,
    series: 'Lecture Notes in Computer Science',
    volume: 15564,
    pages: '277–300',
    publisher: 'Springer, Singapore',
    isbn: '978-981-96-3531-3',
    summary: 'We built Watson to help analysts understand what triggered a network alert. It distinguishes 11 types of activity, from password guessing to denial-of-service attacks.',
    doi: '10.1007/978-981-96-3531-3_14',
    url: 'https://link.springer.com/chapter/10.1007/978-981-96-3531-3_14',
  },
  {
    id: 'comex',
    title: 'COMEX: Deeply Observing Application Behavior on Real Android Devices',
    authors: [
      'Zeya Umayya', 'Dhruv Malik', 'Arpit Nandi', 'Akshat Kumar',
      'Sareena Karapoola', 'Sambuddho Chakravarty',
    ],
    venue: 'CSET',
    year: 2024,
    booktitle: 'Proceedings of the 17th Cyber Security Experimentation and Test Workshop',
    pages: '100–109',
    publisher: 'Association for Computing Machinery',
    isbn: '979-8-4007-0957-9',
    summary: 'Some apps reveal their behavior only when they run. We built COMEX to observe apps on physical Android phones, recording battery use alongside network traffic and operating system activity.',
    doi: '10.1145/3675741.3675745',
    url: 'https://doi.org/10.1145/3675741.3675745',
    slides: 'https://cset24.isi.edu/slides/cset2024-slides-umayya.pdf',
  },
];

export const publications: Publication[] = records.map((paper) => {
  const publishedYear = paper.publishedYear ?? paper.year;
  const fields = {
    author: paper.authors.join(' and ').replaceAll('é', "{\\'e}"),
    title: `{${paper.title}}`,
    booktitle: `${paper.booktitle} (${paper.venue} ${paper.year})`,
    series: paper.series,
    volume: paper.volume,
    year: publishedYear,
    pages: paper.pages.replace('–', '--'),
    publisher: paper.publisher,
    isbn: paper.isbn,
    doi: paper.doi,
    url: paper.url,
  };
  const body = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `  ${key} = {${value}}`)
    .join(',\n');
  const bibtex = `@inproceedings{${paper.id}-${publishedYear},\n${body}\n}`;
  return { ...paper, publishedYear, bibtex };
});
