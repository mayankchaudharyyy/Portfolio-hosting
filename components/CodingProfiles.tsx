import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const PROFILES = [
  {
    platform: 'LeetCode',
    username: 'mayank_chaudharyy',
    link: 'https://leetcode.com/u/mayank_chaudharyy/',
    logo: 'https://cdn.simpleicons.org/leetcode/FFA116',
    darkLogo: 'https://cdn.simpleicons.org/leetcode/FFA116'
  },
  {
    platform: 'GeeksforGeeks',
    username: 'mayankchaudhryy',
    link: 'https://www.geeksforgeeks.org/profile/mayankchaudhryy',
    logo: 'https://cdn.simpleicons.org/geeksforgeeks/2F8D46',
    darkLogo: 'https://cdn.simpleicons.org/geeksforgeeks/2F8D46'
  },
  {
    platform: 'CodeChef',
    username: 'mayankchaudhry',
    link: 'https://www.codechef.com/users/mayankchaudhry',
    logo: 'https://cdn.simpleicons.org/codechef/5B4638',
    darkLogo: 'https://cdn.simpleicons.org/codechef/FFFFFF'
  },
  {
    platform: 'HackerRank',
    username: 'mayankchaudharyy',
    link: 'https://www.hackerrank.com/profile/mayankchaudharyy',
    logo: 'https://cdn.simpleicons.org/hackerrank/00EA64',
    darkLogo: 'https://cdn.simpleicons.org/hackerrank/00EA64'
  },
  {
    platform: 'Codeforces',
    username: 'mynkchaudhary',
    link: 'https://codeforces.com/profile/mynkchaudhary',
    logo: 'https://cdn.simpleicons.org/codeforces/1F8ACB',
    darkLogo: 'https://cdn.simpleicons.org/codeforces/1F8ACB'
  },
  {
    platform: 'LinkedIn',
    username: 'mayankchoudharyy',
    link: 'https://www.linkedin.com/in/mayankchoudharyy/',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg',
    darkLogo: 'https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg'
  },
  {
    platform: 'GitHub',
    username: 'mayankchaudharyyy',
    link: 'https://github.com/mayankchaudharyyy',
    logo: 'https://cdn.simpleicons.org/github/181717',
    darkLogo: 'https://cdn.simpleicons.org/github/FFFFFF'
  }
];

const CodingProfiles: React.FC = () => {
  return (
    <section id="coding-profiles" className="py-16">
      <h2 className="text-2xl font-bold tracking-tight mb-12 text-zinc-900 dark:text-white flex items-center gap-3">
        Profiles
        <span className="h-px flex-1 bg-zinc-200 dark:bg-white/10"></span>
      </h2>

      <div className="space-y-8">
        {PROFILES.map((profile, index) => (
          <a
            key={index}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col md:flex-row gap-4 md:gap-8 group items-start md:items-center p-4 -mx-4 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
          >
            <div className="md:w-1/3 shrink-0 flex items-center gap-4">
              <div className="w-8 h-8 flex items-center justify-center shrink-0">
                <img src={profile.logo} alt={profile.platform} className="w-full h-full object-contain dark:hidden" />
                <img src={profile.darkLogo} alt={profile.platform} className="w-full h-full object-contain hidden dark:block" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {profile.platform}
              </h3>
            </div>
            
            <div className="md:w-2/3 flex items-center gap-2">
              <span className="text-[15px] font-mono text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors">
                @{profile.username}
              </span>
              <ArrowUpRight size={18} className="text-zinc-400 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CodingProfiles;
