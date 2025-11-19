import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { encodeDefaultFieldValues } from 'lightning/pageReferenceUtils';

export default class EtEmailResponse extends NavigationMixin(LightningElement) {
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
		this.email = this.value?.email || {
			subject: 'Test Rendered Subject',
			body: 'Test Rendered Body',
			fromAddress: 'aperez@salesforce.com',
			toAddress: 'aperez@salesforce.com',
			ccAddress: '',
			bccAddress: '',
			templateId: null
		};
	}

	sendEmail() {
		debugger;
		console.log('ET: sendEmail');
		if (!this.email) {
			console.error('ET: email is not set');
			return;
		}

		var pageRef = {
			type: 'standard__quickAction',
			attributes: {
				apiName: 'Global.SendEmail'
			},
			state: {
				recordId: '003Kj00002dzl7cIAA',
				defaultFieldValues: encodeDefaultFieldValues({
					HtmlBody: this.email.body,
					Subject: this.email.subject,
					To: this.email.toAddress
				})
			}
		};

		this[NavigationMixin.Navigate](pageRef);
	}
}

// https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-email.html
// FromAddress
// ToAddress
// CcAddress
// BccAddress
// Subject
// HTMLBody
// RelatedToId
