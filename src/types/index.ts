
export type TCategories = {
    id: string,
    name: string,
    icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
        title?: string;
        titleId?: string;
    } & React.RefAttributes<SVGSVGElement>>;
}

export type ValuePiece = Date | null;

export type Value = ValuePiece | [ValuePiece, ValuePiece];

export type TExpense = {
    id: string,
    name: string,
    description: string,
    amount: number,
    category: number,
    date: Value
}

export type TDriftExpense = Omit<TExpense, 'id'>