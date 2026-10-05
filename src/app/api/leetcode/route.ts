import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get('username') || 'alokyadav9045';

  try {
    const query = `
      query userBadges($username: String!) {
        matchedUser(username: $username) {
          badges {
            id
            name
            shortName
            displayName
            icon
            creationDate
          }
        }
      }
    `;

    const [statsResponse, badgesResponse] = await Promise.all([
      fetch(`https://leetcode-api-faisalshohag.vercel.app/${username}`, {
        next: { revalidate: 3600 } 
      }),
      fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Referer': `https://leetcode.com/${username}/`,
        },
        body: JSON.stringify({
          query: query,
          variables: { username }
        }),
        next: { revalidate: 3600 }
      }).catch(err => {
        console.error("Failed to fetch badges", err);
        return null;
      })
    ]);
    
    if (!statsResponse.ok) {
      throw new Error(`Failed to fetch from LeetCode API: ${statsResponse.statusText}`);
    }

    const data = await statsResponse.json();
    
    let badges = [];
    if (badgesResponse && badgesResponse.ok) {
      const badgesData = await badgesResponse.json();
      if (badgesData?.data?.matchedUser?.badges) {
        badges = badgesData.data.matchedUser.badges;
      }
    }
    
    // Normalize data if it's missing fields but we got a success
    if (data && data.totalSolved !== undefined) {
       return NextResponse.json({
         status: "success",
         totalSolved: data.totalSolved || 0,
         totalQuestions: data.totalQuestions || 3000,
         easySolved: data.easySolved || 0,
         totalEasy: data.totalEasy || 800,
         mediumSolved: data.mediumSolved || 0,
         totalMedium: data.totalMedium || 1600,
         hardSolved: data.hardSolved || 0,
         totalHard: data.totalHard || 700,
         acceptanceRate: data.acceptanceRate || 92.4,
         ranking: data.ranking || 0,
         badges: badges
       });
    }
    throw new Error("Invalid response structure from LeetCode API");
    
  } catch (error) {
    console.error("LeetCode API Error, using fallback:", error);
    // Return static fallback data so the UI NEVER breaks
    return NextResponse.json({
      status: "success",
      totalSolved: 124,
      totalQuestions: 3000,
      easySolved: 80,
      totalEasy: 800,
      mediumSolved: 40,
      totalMedium: 1600,
      hardSolved: 4,
      totalHard: 700,
      acceptanceRate: 92.4,
      ranking: 1500000,
      badges: [],
      isFallback: true
    });
  }
}
