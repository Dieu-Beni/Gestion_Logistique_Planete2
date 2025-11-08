@php
    $qr = $materiel->fichiers->where('type','qr_code')->first();
    // $qrContent = $qr ? Storage::disk('public')->get($qr->path) : null;
    // $qrBase64 = $qrContent ? base64_encode($qrContent) : null;
    //var_dump($qrBase64);
@endphp

<h2>Matériel : {{ $materiel->nom }} ({{ $materiel->code }})</h2>

<p>Campus : {{ $materiel->campus->nom ?? '-' }}</p>
<p>Catégorie : {{ $materiel->categorie->nom ?? '-' }}</p>
<p>État : {{ $materiel->etat }}</p>
<p>Statut : {{ $materiel->statut }}</p>

@if($qr)
    {{-- <img src="data:image/svg+xml;base64,{{ $qrBase64 }}" width="130"> --}}
    <img src="{{ 'Storage/'.$qr->path }}" width="130>"
@else
    <p>Aucun QR code.</p>
@endif

<hr>

<h3>Fichiers :</h3>
@if(count($files) > 0)
<ul>
@foreach($files as $f)
    <li>
        {{ $f->nom }} ({{ $f->type }}) — 
        <a href="{{ Storage::url($f->path) }}" target="_blank">Voir</a> |
        {{-- <a href="{{ route('fichiers.download', $f->id) }}">Télécharger</a> --}}
    </li>
@endforeach
</ul>
@else
<p>Aucun fichier disponible.</p>
@endif
