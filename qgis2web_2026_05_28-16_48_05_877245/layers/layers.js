ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682599.790581, 9187082.304727, 705780.617556, 9199555.618431]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univunion_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_1 = format_aksesibilitas_univunion_1.readFeatures(json_aksesibilitas_univunion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_aksesibilitas_univunion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_1.addFeatures(features_aksesibilitas_univunion_1);
var lyr_aksesibilitas_univunion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_1, 
                style: style_aksesibilitas_univunion_1,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_2.png" /> <br />' });
var format_PTNdiSurabya_2 = new ol.format.GeoJSON();
var features_PTNdiSurabya_2 = format_PTNdiSurabya_2.readFeatures(json_PTNdiSurabya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNdiSurabya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdiSurabya_2.addFeatures(features_PTNdiSurabya_2);
var lyr_PTNdiSurabya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdiSurabya_2, 
                style: style_PTNdiSurabya_2,
                popuplayertitle: 'PTN di Surabya',
                interactive: true,
    title: 'PTN di Surabya<br />\
    <img src="styles/legend/PTNdiSurabya_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNdiSurabya_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNdiSurabya_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdiSurabya_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNdiSurabya_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNdiSurabya_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNdiSurabya_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNdiSurabya_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNdiSurabya_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNdiSurabya_2_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_aksesibilitas_univunion_1.setVisible(true);lyr_PTNdiSurabya_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_aksesibilitas_univunion_1,lyr_PTNdiSurabya_2];
lyr_aksesibilitas_univunion_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdiSurabya_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Ranking QS WUR': 'Ranking QS WUR', 'Tahun Berdiri': 'Tahun Berdiri', 'Fakultas': 'Fakultas', 'Foto': 'Foto', });
lyr_aksesibilitas_univunion_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdiSurabya_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Ranking QS WUR': 'TextEdit', 'Tahun Berdiri': 'Range', 'Fakultas': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_aksesibilitas_univunion_1.set('fieldLabels', {'fid': 'header label - visible with data', 'Access': 'inline label - always visible', });
lyr_PTNdiSurabya_2.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Ranking QS WUR': 'no label', 'Tahun Berdiri': 'no label', 'Fakultas': 'no label', 'Foto': 'no label', });
lyr_PTNdiSurabya_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});