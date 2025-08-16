export const formatDate = (dateStr: string) : string => {
    const dateObj = new Date(dateStr);

    const options : Intl.DateTimeFormatOptions = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    };

    return new Intl.DateTimeFormat('es-ES', options).format(dateObj);
}