/* Incremental scan attachments: four approved public historical JCT records.
 * Source images are previously redacted viewer excerpts; no raw originals.
 * OPAIE / Jewish Community of Thessaloniki Digital Repository, CC BY-NC 4.0.
 */
(() => {
  'use strict';
  const license = 'CC BY-NC 4.0 · https://creativecommons.org/licenses/by-nc/4.0/';
  const attribution = 'OPAIE / Jewish Community of Thessaloniki Digital Repository';
  const attachments = [
    {
      id: 'MN-1949-L-Moses-Haim-Matsa-Inheritance',
      sourceGuard: '0118453 pp131–132',
      reference: 'JCT03/1/00/0967 0439032 · pp.48–49',
      url: 'https://repository.jct.gr/en/items/044cc7ca-076e-4fb8-9fcb-e7c766b6e7e1',
      he: 'עותק נוסף של ההצהרה; קטעי צילומי מסך חתוכים, שוליים הושמטו והושחרו פרטים מטעמי פרטיות. שני העמודים חוברו במפריד.',
      en: 'Additional copy of the declaration; cropped viewer excerpts, with margins omitted and privacy redactions applied. Two pages joined with a separator.'
    },
    {
      id: 'MN-1947-L-Jacob-Kinship154',
      sourceGuard: '0447070 pp536–537',
      reference: 'JCT03/1/00/1011 0447070 · p.536',
      url: 'https://repository.jct.gr/en/items/7f105bca-87dd-4f3b-80e6-aad08230d767',
      he: 'קטע צילום מסך של עמוד התעודה; שוליים ריקים הושמטו.',
      en: 'Cropped viewer capture of the certificate page; blank bottom margin omitted.'
    },
    {
      id: 'MN-1946-D-Jacob-Matsa-Court863',
      sourceGuard: '0447073 pp540–541',
      reference: 'JCT03/1/00/1011 0447073 · pp.540–541',
      url: 'https://repository.jct.gr/en/items/15ba8ad5-6c72-4276-9ed7-fac3b7093434',
      he: 'קטעי צילום מסך חתוכים; פרטי מצהירים שאינם קשורים הושחרו. שני העמודים חוברו במפריד.',
      en: 'Cropped viewer excerpts; unrelated declarant details redacted. Two pages joined with a separator.'
    },
    {
      id: 'MN-1949-L-Abraham-Matsa-Notarial-Sale',
      sourceGuard: '0447075 pp542–547',
      reference: 'JCT03/1/00/1011 0447075 · excerpts from pp.544–545',
      url: 'https://repository.jct.gr/en/items/b14a9a89-305f-45fd-8360-5198dd430648',
      he: 'קטעים נבחרים בלבד, לא מלוא החוזה; הושחרו פרטי כתובות, מחיר, עדים ומשתתפים שאינם קשורים. שני הקטעים חוברו במפריד.',
      en: 'Selected excerpts only, not the entire deed; addresses, price, witness and unrelated participant details redacted. Two excerpts joined with a separator.'
    }
  ];
  for (const item of attachments) {
    const matches = RECORDS.filter(record => record.id === item.id);
    if (matches.length !== 1) {
      console.warn('[scan attachments] missing/duplicate record; skipped:', item.id);
      continue;
    }
    const row = matches[0];
    if (typeof row.source !== 'string' || !row.source.includes(item.sourceGuard) ||
        row.scan != null || row.scanCredit != null || row.scanCreditUrl != null ||
        row.scanCreditLabel != null) {
      console.warn('[scan attachments] conflicting source or existing attachment; skipped:', item.id);
      continue;
    }
    Object.assign(row, {
      scan: 'scans/' + item.id + '.png',
      scanCredit: [
        attribution + ' · ' + item.reference + ' · ' + license + ' · ' + item.he,
        attribution + ' · ' + item.reference + ' · ' + license + ' · ' + item.en
      ],
      scanCreditUrl: item.url,
      scanCreditLabel: ['מקור וזכויות שימוש', 'Repository item and rights']
    });
  }
})();
