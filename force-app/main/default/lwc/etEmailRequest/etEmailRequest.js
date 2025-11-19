import { LightningElement, api } from 'lwc';

export default class EtEmailRequest extends LightningElement {
	_value;
	_readOnly = false;
	email = {};

	@api
	get readOnly() {
		return this._readOnly;
	}
	set readOnly(value) {
		console.log('ET: readOnly: ', readOnly);
		this._readOnly = value;
	}

	@api
	get value() {
		return this._value;
	}
	set value(value) {
		console.log('ET: value: ', value);
		this._value = value;
	}

	connectedCallback() {
		console.log('ET: conectedCallback');
		if (this.value && typeof this.value === 'object' && !Array.isArray(this.value)) {
			this.email = this.value;
		} else {
			this.email = {
				subject: 'Test Request Subject',
				body: 'Test Request Body',
				fromAddress: 'aperez@salesforce.com',
				toAddress: 'aperez@salesforce.com',
				ccAddress: '',
				bccAddress: '',
				templateId: null
			};
			this.dispatchEvent(
				new CustomEvent('valuechange', {
					detail: {
						value: this.email
					}
				})
			);
		}
	}

	handleInputChange(event) {
		event.stopPropagation();
		const { name, value } = event.target;
		this.email[name] = value;

		this.dispatchEvent(
			new CustomEvent('valuechange', {
				detail: {
					value: this.email
				}
			})
		);
	}
}
