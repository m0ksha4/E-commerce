export enum DiscountEnum{
    fixedAmount='fixedAmount',
    percentage = 'percentage'
}

export enum paymentmethodEnum {
  COD = 'COD',
  credit = 'credit',
}

export enum OrderStatusEnum {
    pending = 'pending',
    placed = 'placed',
    shipping = 'shipping',
    delivered = 'delivered',
    canceled = 'canceled ',
    refunded = 'refunded'
}

export enum SYS_ROLE{
    user,
    asmin,
    SELLER
}
export enum SYS_GENDER{
    male,
    female,
}
export enum SYS_PROVIDER{
    system,
    google
}