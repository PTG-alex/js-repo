    const campaignData = [
        { 
        image1: 'https://www.ptglab.com/media/tyapwjry/12-days-of-christmas-2026-header-01.png',
        image2: 'https://www.ptglab.com/media/a03f0dpe/12-days-of-christmas-2026-day-01.jpg',
        text: 'On the first day of Christmas, we’ve brewed up a special gift for you. Enter to win a custom Lab Coat Mug. Available today, December 14th, 2026 only.'
    },
    { 
        image1: 'https://www.ptglab.com/media/3pzd2smt/12-days-of-christmas-2026-header-02.png',
        image2: 'https://www.ptglab.com/media/gxmdfaya/12-days-of-christmas-2026-day-02.jpg', 
        text: 'On the second day of Christmas, we’re fueling your holiday cheer. Make every morning brew-tiful with a new Nespresso Machine. This offer is available today, December 15th, 2026 only.'
    },
    { 
        image1: 'https://www.ptglab.com/media/4pflltnl/12-days-of-christmas-2026-header-03.png',
        image2: 'https://www.ptglab.com/media/hb2fert2/12-days-of-christmas-2026-day-03.jpg',
        text: 'On the third day of Christmas, we’re making spirits brighter. Enter now to win our Able AI sweater sticker. This offer is open today, December 16th, 2026 for a limited time and while supplies last. '
    },
    { 
        image1: 'https://www.ptglab.com/media/nxgm4qcz/12-days-of-christmas-2026-header-04.png',
        image2: 'https://www.ptglab.com/media/dwqdde21/12-days-of-christmas-2026-day-04.jpg',
        text: 'On the fourth day of Christmas, our secret prize is ready to hatch! Make every morning more special with your very own Hatch Alarm Clock. This offer is available today, December 17th, 2026 only. ' 
    },
    { 
        image1: 'https://www.ptglab.com/media/u0tpim31/12-days-of-christmas-2026-header-05.png',
        image2: 'https://www.ptglab.com/media/yyvjygv2/12-days-of-christmas-2026-day-05.jpg',
        text: 'On the fifth day of Christmas, holiday cheer has never been more clear! Enter to win a Mini Microscope. Available today, December 18th, 2026 while supplies last. '
    },
    { 
        image1: 'https://www.ptglab.com/media/soqpfej2/12-days-of-christmas-2026-header-06.png',
        image2: 'https://www.ptglab.com/media/0kfeivni/12-days-of-christmas-2026-day-06.jpg',
        text: 'On the sixth day of Christmas, it’s to recover from all of the amazing prizes we’ve already revealed! Enter to win a Therabody Massage Gun. Available today, December 19th, 2026 while supplies last. '
    },
    { 
        image1: 'https://www.ptglab.com/media/1a2ji41s/12-days-of-christmas-2026-header-07.png',
        image2: 'https://www.ptglab.com/media/eqif21bt/12-days-of-christmas-2026-day-07.jpg',
        text: 'On the seventh day of Christmas, your benchtop is about to get a whole lot cooler. Enter to win a benchtop cooler while supplies last. This offer is only available on December 20th, 2026. '
    },
    { 
        image1: 'https://www.ptglab.com/media/3c1mfosy/12-days-of-christmas-2026-header-08.png',
        image2: 'https://www.ptglab.com/media/155h3d3z/12-days-of-christmas-2026-day-08.jpg',
        text: 'On the eighth day of Christmas, we’re giving away these lab inspired lego sets! Don’t wait, this offer is only available on December 21st, 2026. '
    },
    { 
        image1: 'https://www.ptglab.com/media/i5tpy4gz/12-days-of-christmas-2026-header-09.png',
        image2: 'https://www.ptglab.com/media/t1wppibu/12-days-of-christmas-2026-day-09.jpg',
        text: 'On the ninth day of Christmas, we’re treating your lab to lunch! Enter to win a team lunch and bring some festive cheer to the whole lab. This is only available December 22nd, 2026. '
    },
    { 
        image1: 'https://www.ptglab.com/media/0p0n4c55/12-days-of-christmas-2026-header-010.png',
        image2: 'https://www.ptglab.com/media/olsm5mph/12-days-of-christmas-2026-day-10.jpg',
        text: 'On the tenth day of Christmas, we’re helping keep your holiday organized with this Skylight Calendar! Entries are only available on December 23rd, 2026.'
    },
    { 
        image1: 'https://www.ptglab.com/media/inmfbbm0/12-days-of-christmas-2026-header-11.png',
        image2: 'https://www.ptglab.com/media/44anseu1/12-days-of-christmas-2026-day-11.jpg',
        text: 'On the eleventh day of Christmas, we cooked up an awesome raffle with a brand new air fryer! Entries for this raffle are only available on December 24th, 2026.'
    },
    { 
        image1: 'https://www.ptglab.com/media/w1nmxavo/12-days-of-christmas-2026-header-12.png',
        image2: 'https://www.ptglab.com/media/esucunid/12-days-of-christmas-2026-day-12.jpg',
        text: 'On the twelfth day of Christmas, what is more fitting than to give away a 12 Days of Christmas commemorative plate set! Entries to win this plate set are only available December 25th, 2026. Happy Holidays!'
    }
];

// Get Pacific Time using Intl.DateTimeFormat
const pacificNow = new Date(
    new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
    }).format()
);

// Set the campaign start and end dates
const startDate = new Date(2026, 12, 14); // Start date (year, month - 1, day)
const endDate = new Date(startDate.getTime() + 12 * 24 * 60 * 60 * 1000); // End date (12 days later)

// Select DOM elements
const campaignImage1 = document.getElementById('campaign-image1');
const campaignImage2 = document.getElementById('campaign-image2');
const campaignText = document.getElementById('campaign-text');

// Determine if we are before, during, or after the campaign
if (pacificNow < startDate) {
    // Before the campaign
    campaignImage1.src = 'https://www.ptglab.com/media/qegf3t32/12-days-of-christmas-2026-banner.jpg'; 
    campaignImage1.alt = 'Proteintech 12 Days of Christmas placeholder image';
    campaignImage2.src = 'https://www.ptglab.com/media/pwjfq1aa/12-days-of-christmas-2026-day-00.jpg'; 
    campaignText.textContent = 'Get ready! The 12 Days of Christmas giveaway is coming soon!';
} else if (pacificNow >= startDate && pacificNow < endDate) {
    // During the campaign
    const dayDiff = Math.floor((pacificNow - startDate) / (1000 * 60 * 60 * 24));
    campaignImage1.src = campaignData[dayDiff].image1;
    campaignImage2.src = campaignData[dayDiff].image2;
    campaignImage1.alt = `Image for ${campaignData[dayDiff].text}`;
    campaignImage2.alt = `Image for ${campaignData[dayDiff].text}`;
    campaignText.textContent = campaignData[dayDiff].text;
} else {
    // After the campaign
    campaignImage1.src = 'https://www.ptglab.com/media/m1if2f5c/12-days-of-christmas-2026-header-end.png'; 
    campaignImage2.src = 'https://www.ptglab.com/media/esucunid/12-days-of-christmas-2026-day-12.jpg'; 
    campaignImage1.alt = 'Placeholder image for campaign ended';
    campaignImage2.alt = 'Placeholder image for campaign ended';
    campaignText.textContent = 'Our giveaway has ended.';
}

