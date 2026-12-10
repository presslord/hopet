export default function Loading() {
    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-5">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#200f09]" />
            <p className="text-gray-600">Загрузка страницы</p>
        </div>
    );
}
