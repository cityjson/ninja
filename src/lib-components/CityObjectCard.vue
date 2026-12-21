<template>
  <div
    :id="cityobject_id"
    class="card mb-2"
    :class="{ 'border-primary' : selected }"
  >
    <div
      class="card-body"
      style="overflow: auto; max-height: 600px"
    >
      <CityObjectInfo
        :citymodel="citymodel"
        :cityobject="cityobject"
        :cityobject_id="cityobject_id"
        :geometry-id="geometryId"
        :boundary-id="boundaryId"
        :editable="editable"
        @input="saveChanges"
        @close="$emit('close')"
      ></CityObjectInfo>
    </div>
  </div>
</template>

<script>
import CityObjectInfo from './CityObjectInfo.vue';
import { getIconStyle } from '../helpers/icons';

export default {
	name: "CityObjectCard",
	components: {
		CityObjectInfo
	},
	props: {
		citymodel: Object,
		cityobject: Object,
		cityobject_id: String,
		geometryId: {
			type: Number,
			default: - 1
		},
		boundaryId: {
			type: Number,
			default: - 1
		},
		selected: {
			type: Boolean,
			default: false
		},
		expanded: {
			type: Number,
			default: 0
		},
		editable: {
			type: Boolean,
			default: true
		}
	},
	data() {

		return {
			edit_mode: false,
		};

	},
	computed: {
		attributesCount: function () {

			return Object.keys( this.cityobject.attributes ).length;

		},
		hasAttributes: function () {

			return "attributes" in this.cityobject && this.attributesCount > 0;

		},
		hasGeometries: function () {

			return this.cityobject.geometry;

		},
		iconType: function () {

			return this.getIconStyle( this.cityobject );

		},
		jsonString: {
			get: function () {

				return JSON.stringify( this.cityobject, undefined, 4 );

			}
		}
	},
	methods: {
		is_mode( mode ) {

			return this.expanded == mode;

		},
		select_this() {

			this.$emit( 'object_clicked', this.cityobject_id );

		},
		getObject( objid ) {

			if ( this.citymodel ) {

				return this.citymodel.CityObjects[ objid ];

			} else {

				return {};

			}

		},
		getIconStyle( cityobj, with_colour = true ) {

			return getIconStyle( cityobj, with_colour );

		},
		saveChanges( newCityObject ) {

			console.log( newCityObject );

			this.$emit( 'input', newCityObject );

		}
	}
};
</script>
