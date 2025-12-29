import champions from '../assets/badges/champions.png';
import finalists from '../assets/badges/finalists.png';
import semifinalists from '../assets/badges/semi-finalists.png';
import quarterfinalists from '../assets/badges/quarter-finalists.png';
import partialoctofinalists from '../assets/badges/partial-octo-finalists.png';
import octofinalists from '../assets/badges/octo-finalists.png';
import noviceChampions from '../assets/badges/novice-champions.png';
import noviceSemifinalists from '../assets/badges/novice-semi-finalists.png';

export const OUTROUND_PRIORITY = {
    "Grand Final": 1,
    "Finals": 1,
    "Semifinals": 2,
    "Quarterfinals": 3,
    "Partial Octofinals": 4,
    "Octofinals": 5,
    "Novice Finals": 6,
    "Novice Semifinals": 7
};

const BADGE_IMAGES = {
    "Grand Final": champions,
    "Finals": finalists,
    "Semifinals": semifinalists,
    "Quarterfinals": quarterfinalists,
    "Partial Octofinals": partialoctofinalists,
    "Octofinals": octofinalists,
    "Novice Finals": noviceChampions,
    "Novice Semifinals": noviceSemifinalists
};

export const getBadgeInfo = (furthestRounds, tournamentsDebated = 0) => {
    // Find the best round reached
    let bestRound = null;
    let bestPriority = Infinity;

    for (const round of furthestRounds) {
        const priority = OUTROUND_PRIORITY[round.roundName];
        if (priority !== undefined && priority < bestPriority) {
            bestPriority = priority;
            bestRound = round;
        }
    }

    // Count championships won
    const championshipsWon = furthestRounds.filter(
        round => (round.roundName === "Grand Final" || round.roundName === "Finals") && round.won === true
    ).length;
    
    // Count total finals reached
    const finalsReached = furthestRounds.filter(
        round => round.roundName === "Grand Final" || round.roundName === "Finals"
    ).length;

    if (championshipsWon > 0) {
        const text = championshipsWon === 1 ? "CHAMPION" : `${championshipsWon}X CHAMPION`;
        return { text, subtext: "tournament champion this season", badge: champions };
    } else if (finalsReached > 0) {
        const text = finalsReached === 1 ? "FINALIST" : `${finalsReached}X FINALIST`;
        return { text, subtext: "tournament finalist this season", badge: finalists };
    } else if (bestRound) {
        const roundName = bestRound.roundName;
        const count = furthestRounds.filter(r => r.roundName === roundName).length;
        const text = count === 1 ? roundName : `${count}X ${roundName}`;
        const badgeImage = BADGE_IMAGES[roundName] || null;
        const subtext = `reached ${roundName} this season`;
        return { text, subtext, badge: badgeImage };
    } else {
        const text = "DEBATER";
        const subtext = `${tournamentsDebated} tournament${tournamentsDebated !== 1 ? 's' : ''} this season`;
        return { text, subtext, badge: null };
    }
};
