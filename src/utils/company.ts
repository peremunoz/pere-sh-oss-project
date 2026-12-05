export interface CompanyInfo {
  id: string;
  name: string;
  account: string;
  category: 'company' | 'project';
}

type AccountEntry = Omit<CompanyInfo, 'category'>;

const COMPANY_ACCOUNTS: AccountEntry[] = [
  { id: 'adobe', name: 'Adobe', account: 'adobe' },
  { id: 'microsoft', name: 'Microsoft', account: 'microsoft' },
];

const PROJECT_ACCOUNTS: AccountEntry[] = [
  { id: 'akkadotnet', name: 'Akka.NET', account: 'akkadotnet' },
  { id: 'obsidian', name: 'Obsidian', account: 'obsidianmd' },
  { id: 'serilog', name: 'Serilog', account: 'serilog' },
  { id: 'vuejs', name: 'Vue.js', account: 'vuejs' },
];

const ALL_ACCOUNTS: CompanyInfo[] = [
  ...COMPANY_ACCOUNTS.map((entry) => ({ ...entry, category: 'company' as const })),
  ...PROJECT_ACCOUNTS.map((entry) => ({ ...entry, category: 'project' as const })),
];

/** Returns company or project metadata when a repository belongs to a mapped GitHub account. */
export function getCompanyForRepo(repo: string): CompanyInfo | null {
  const repoLower = (repo || '').toLowerCase().trim();

  return (
    ALL_ACCOUNTS.find(
      ({ account }) => repoLower.startsWith(`${account}/`) || repoLower === account
    ) ?? null
  );
}
