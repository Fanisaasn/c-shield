{{--
    Admin search box.
    Params: $action (URL), $placeholder, $name (default "q"), $hidden (extra query params to keep).
--}}
@php
    $name = $name ?? 'q';
    $hidden = $hidden ?? [];
    $value = (string) request($name, '');
@endphp
<form method="GET" action="{{ $action }}" role="search" class="flex flex-1 flex-wrap items-center gap-2">
    @foreach ($hidden as $key => $hiddenValue)
        <input type="hidden" name="{{ $key }}" value="{{ $hiddenValue }}">
    @endforeach
    {{-- Icon and input sit side by side in one bordered box, so the icon can never cover the text. --}}
    <label class="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 focus-within:border-teal-500">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="1.8"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        <input type="search" name="{{ $name }}" value="{{ $value }}" maxlength="200"
               placeholder="{{ $placeholder ?? 'Cari...' }}" aria-label="{{ $placeholder ?? 'Cari' }}"
               class="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm"
               style="border: 0; border-radius: 0; padding: 0; background: transparent; outline: none; box-shadow: none;">
    </label>
    <button type="submit" class="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">Cari</button>
    @if (trim($value) !== '')
        <a href="{{ $action }}{{ $hidden ? '?'.http_build_query($hidden) : '' }}"
           class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Reset</a>
    @endif
</form>
