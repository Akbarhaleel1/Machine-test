const generateOrderNumber = () => {
    const date = new Date();
    const yyyymmdd = date.toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `ORD-${yyyymmdd}-${rand}`;
};

module.exports = generateOrderNumber;
