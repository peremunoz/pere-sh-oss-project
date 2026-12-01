export interface CompanyInfo {
  id: string;
  name: string;
  account: string;
  category: 'company' | 'project';
}

const COMPANY_ACCOUNTS: CompanyInfo[] = [
  // Companies
  { id: 'adobe', name: 'Adobe', account: 'adobe', category: 'company' },
  { id: 'microsoft', name: 'Microsoft', account: 'microsoft', category: 'company' },
  // Projects
  { id: 'obsidian', name: 'Obsidian', account: 'obsidianmd', category: 'project' },
  { id: 'serilog', name: 'Serilog', account: 'serilog', category: 'project' },
  { id: 'vuejs', name: 'Vue.js', account: 'vuejs', category: 'project' },
];

/** Returns company metadata when a repository belongs to a mapped GitHub account. */
export function getCompanyForRepo(repo: string): CompanyInfo | null {
  const repoLower = (repo || '').toLowerCase().trim();

  return (
    COMPANY_ACCOUNTS.find(
      ({ account }) => repoLower.startsWith(`${account}/`) || repoLower === account
    ) ?? null
  );
}
