<h2>Liste des Materiels</h2>

<table border="1" cellpadding="5" cellspacing="0">
    <thead>
        <tr>
            <th>QR Code</th>
            <th>Nom</th>
            <th>Code</th>
            <th>Campus</th>
            <th>Catégorie</th>
            <th>État</th>
            <th>Statut</th>
            <th>Prix</th>
        </tr>
    </thead>
    <tbody>
        @foreach($materiels as $materiel)
        @php
            $qr = $materiel->fichiers->where('type','qr_code')->first();
        @endphp
        <tr>

            <td><img src="{{ 'Storage/'.$qr->path }}" width="80"></td>
            <td>{{ $materiel->nom }}</td>
            <td>{{ $materiel->code }}</td>
            <td>{{ $materiel->campus->nom ?? '-' }}</td>
            <td>{{ $materiel->categorie->nom ?? '-' }}</td>
            <td>{{ $materiel->etat }}</td>
            <td>{{ $materiel->statut }}</td>
            <td>{{ $materiel->prix_unitaire }} FCFA</td>
        </tr>
        @endforeach
    </tbody>