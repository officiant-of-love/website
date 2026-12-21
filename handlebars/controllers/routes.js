const router = require('express').Router();

router.get('/', (req, res) => {
    const stats = [
        {
            icon: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            title: '400+',
            text: 'Couples United in Marriage'
        },
        {
            icon: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            title: '150+',
            text: 'Lives Lovingly Honored'
        },
        {
            icon: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            title: '2018',
            text: 'Established'
        },
        {
            icon: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            title: '100%',
            text: 'Committed to Honoring Your Wishes'
        },
    ];
    const milestones = [
        {
            image: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            imageAlt: '',
            title: 'Weddings',
            text: 'Personalized ceremonies that celebrate your unique love story'
        },
        {
            image: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            imageAlt: '',
            title: 'Vow Renewals',
            text: 'Reaffirm your commitment and celebrate the journey you share.'
        },
        {
            image: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            imageAlt: '',
            title: 'Funerals & Celebrations of Life',
            text: "Honor a loved one's life, legacy, and impact with a meaningful service."
        },
        {
            image: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            imageAlt: '',
            title: 'Baptisms & Baby Blessings',
            text: 'Welcome your little one with a heartfelt ceremony for your family and beliefs.'
        },
                {
            image: 'https://img.icons8.com/sf-regular/48/FFFFFF/like.png',
            imageAlt: '',
            title: 'Quinceañeras',
            text: 'A beautiful celebration of growth, family, and new beginnings.'
        },
    ];
    res.render('homepage', { stats, milestones })
});
router.get('/weddings', (req, res) => res.render('weddings'));
router.get('/funerals', (req, res) => res.render('funerals'));
router.get('/other-services', (req, res) => res.render('other'));

module.exports = router;